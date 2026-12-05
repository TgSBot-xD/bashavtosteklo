import { withSentryConfig } from '@sentry/nextjs/config';

import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default withSentryConfig(nextConfig, {
  // Отключить загрузку source maps в GlitchTip (не поддерживается)
  sourcemaps: {
    disable: true,
  },

  // Отключить телеметрию Sentry
  telemetry: false,

  // Скрыть логи сборки
  silent: false,
});
