import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  tracesSampleRate: process.env.NODE_ENV === 'development' ? 1.0 : 0.1,
  tunnel: '/monitoring.php',
  sendDefaultPii: false,
  beforeSend(event) {
    delete event.request;
    delete event.user;
    delete event.breadcrumbs;
    return event;
  },
});
