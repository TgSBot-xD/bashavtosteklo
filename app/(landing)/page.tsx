import { YandexMetricaProvider } from 'next-yandex-metrica';

import { MainPage } from 'src/pages/landing/ui/main';

export default function Home() {
  return (
    <YandexMetricaProvider
      tagID={106549409}
      router="app"
      initParameters={{
        webvisor: false,
        clickmap: true,
        ecommerce: 'dataLayer',
        accurateTrackBounce: true,
        trackLinks: true,
      }}
    >
      <MainPage />
    </YandexMetricaProvider>
  );
}
