#!/usr/bin/env bash
set -euo pipefail

tmp="$(mktemp -d)"
pid=""
cleanup() {
  if [[ -n "$pid" ]]; then kill "$pid" 2>/dev/null || true; fi
  rm -rf "$tmp"
}
trap cleanup EXIT
cp public/monitoring.php "$tmp/"
start_server() {
  SENTRY_DSN="$1" NEXT_PUBLIC_SENTRY_DSN="" php -S 127.0.0.1:18765 -t "$tmp" >"$tmp/server.log" 2>&1 &
  pid=$!
  for _ in {1..30}; do
    if curl -s -o /dev/null http://127.0.0.1:18765/monitoring.php; then return; fi
    sleep 0.1
  done
  cat "$tmp/server.log"
  exit 1
}
expect_status() {
  local expected="$1"
  shift
  local actual
  actual="$(curl -sS -o /dev/null -w '%{http_code}' "$@" http://127.0.0.1:18765/monitoring.php)"
  if [[ "$actual" != "$expected" ]]; then
    echo "Expected $expected, got $actual"
    exit 1
  fi
}
start_server ""
expect_status 405
expect_status 415 -X POST -H 'Content-Type: application/json' --data '{}'
expect_status 503 -H 'Content-Type: text/plain' --data '{}'
kill "$pid"
wait "$pid" 2>/dev/null || true
pid=""
start_server "https://aaaaaaaaaaaaaaaa@app.glitchtip.com/1"
expect_status 400 -H 'Content-Type: text/plain' --data 'not-json'
expect_status 403 -H 'Content-Type: text/plain' --data '{"dsn":"https://aaaaaaaaaaaaaaaa@example.com/1"}'
expect_status 403 -H 'Content-Type: text/plain' --data '{"dsn":"https://aaaaaaaaaaaaaaaa@app.glitchtip.com/2"}'
head -c 1048577 /dev/zero >"$tmp/large"
expect_status 413 -H 'Content-Type: text/plain' --data-binary "@$tmp/large"
for _ in {1..27}; do
  expect_status 400 -H 'Content-Type: text/plain' --data '{}'
done
expect_status 429 -H 'Content-Type: text/plain' --data '{}'
echo 'Monitoring rejection tests passed (no external requests).'
