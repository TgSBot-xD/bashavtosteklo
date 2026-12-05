<?php
declare(strict_types=1);

const MAX_BODY_BYTES = 1048576;
const RATE_LIMIT_REQUESTS = 60;
const RATE_LIMIT_WINDOW_SECONDS = 60;
const GLITCHTIP_HOST = 'app.glitchtip.com';

header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function respond(int $status, string $message = ''): void
{
    http_response_code($status);
    if ($message !== '') {
        header('Content-Type: text/plain; charset=utf-8');
        echo $message;
    }
    exit;
}

function enforceRateLimit(): void
{
    $clientAddress = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
    $fileName = sys_get_temp_dir() . '/bashavtosteklo-sentry-' . hash('sha256', $clientAddress) . '.json';
    $handle = @fopen($fileName, 'c+');

    // Если временное хранилище недоступно, endpoint продолжает работать.
    // Ограничение на размер тела всё равно защищает основной ресурсный контур.
    if ($handle === false || !flock($handle, LOCK_EX)) {
        if (is_resource($handle)) {
            fclose($handle);
        }
        return;
    }

    $now = time();
    $stored = stream_get_contents($handle);
    $state = is_string($stored) ? json_decode($stored, true) : null;

    if (!is_array($state) || !isset($state['startedAt'], $state['count'])) {
        $state = ['startedAt' => $now, 'count' => 0];
    }

    if ($now - (int) $state['startedAt'] >= RATE_LIMIT_WINDOW_SECONDS) {
        $state = ['startedAt' => $now, 'count' => 0];
    }

    if ((int) $state['count'] >= RATE_LIMIT_REQUESTS) {
        flock($handle, LOCK_UN);
        fclose($handle);
        header('Retry-After: ' . RATE_LIMIT_WINDOW_SECONDS);
        respond(429, 'Too Many Requests');
    }

    $state['count'] = (int) $state['count'] + 1;
    rewind($handle);
    ftruncate($handle, 0);
    fwrite($handle, json_encode($state, JSON_THROW_ON_ERROR));
    fflush($handle);
    flock($handle, LOCK_UN);
    fclose($handle);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, 'Method Not Allowed');
}

$contentLength = filter_var($_SERVER['CONTENT_LENGTH'] ?? null, FILTER_VALIDATE_INT);
if ($contentLength !== false && $contentLength !== null && $contentLength > MAX_BODY_BYTES) {
    respond(413, 'Payload Too Large');
}

$contentType = strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0]));
$allowedContentTypes = [
    'application/octet-stream',
    'application/x-sentry-envelope',
    'text/plain',
];

if (!in_array($contentType, $allowedContentTypes, true)) {
    respond(415, 'Unsupported Media Type');
}

$rawBody = file_get_contents('php://input', false, null, 0, MAX_BODY_BYTES + 1);
if ($rawBody === false || $rawBody === '') {
    respond(400, 'Empty Payload');
}

if (strlen($rawBody) > MAX_BODY_BYTES) {
    respond(413, 'Payload Too Large');
}

enforceRateLimit();

$lines = explode("\n", $rawBody, 2);
try {
    $header = json_decode($lines[0], true, 16, JSON_THROW_ON_ERROR);
} catch (JsonException) {
    respond(400, 'Invalid Envelope Header');
}

if (!is_array($header) || !isset($header['dsn']) || !is_string($header['dsn'])) {
    respond(400, 'Missing DSN');
}

$parsedDsn = parse_url($header['dsn']);
if (!is_array($parsedDsn)) {
    respond(400, 'Invalid DSN');
}

$scheme = strtolower($parsedDsn['scheme'] ?? '');
$host = strtolower($parsedDsn['host'] ?? '');
$port = $parsedDsn['port'] ?? 443;
$publicKey = $parsedDsn['user'] ?? '';
$projectId = trim($parsedDsn['path'] ?? '', '/');

if ($scheme !== 'https' || $host !== GLITCHTIP_HOST || $port !== 443) {
    respond(403, 'Forbidden DSN');
}

if (!preg_match('/^[A-Za-z0-9]{16,64}$/', $publicKey)) {
    respond(400, 'Invalid Public Key');
}

if (!preg_match('/^[1-9][0-9]{0,15}$/', $projectId)) {
    respond(400, 'Invalid Project ID');
}

// Если DSN задан в окружении PHP, endpoint становится строгим allowlist для одного проекта.
$configuredDsn = getenv('SENTRY_DSN') ?: getenv('NEXT_PUBLIC_SENTRY_DSN');
if (is_string($configuredDsn) && $configuredDsn !== '') {
    $expectedDsn = parse_url($configuredDsn);
    $expectedKey = is_array($expectedDsn) ? ($expectedDsn['user'] ?? '') : '';
    $expectedProject = is_array($expectedDsn) ? trim($expectedDsn['path'] ?? '', '/') : '';

    if (!hash_equals($expectedKey, $publicKey) || !hash_equals($expectedProject, $projectId)) {
        respond(403, 'Forbidden Project');
    }
}

$targetUrl = sprintf(
    'https://%s/api/%s/envelope/?sentry_key=%s&sentry_version=7',
    GLITCHTIP_HOST,
    rawurlencode($projectId),
    rawurlencode($publicKey),
);

$curl = curl_init($targetUrl);
if ($curl === false) {
    respond(502, 'Monitoring Upstream Unavailable');
}

curl_setopt_array($curl, [
    CURLOPT_POST => true,
    CURLOPT_POSTFIELDS => $rawBody,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_FOLLOWLOCATION => false,
    CURLOPT_CONNECTTIMEOUT => 3,
    CURLOPT_TIMEOUT => 5,
    CURLOPT_PROTOCOLS => CURLPROTO_HTTPS,
    CURLOPT_HTTPHEADER => [
        'Content-Type: application/x-sentry-envelope',
    ],
]);

$response = curl_exec($curl);
$httpCode = (int) curl_getinfo($curl, CURLINFO_HTTP_CODE);
$hasTransportError = $response === false;
curl_close($curl);

if ($hasTransportError || $httpCode < 200 || $httpCode >= 300) {
    respond(502, 'Monitoring Upstream Unavailable');
}

respond(204);
