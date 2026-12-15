'use client';

import { useState, useSyncExternalStore } from 'react';

import { companyData } from '../../config/company-data';

const COORDINATES: [number, number] = [
  companyData.coordinates.latitude,
  companyData.coordinates.longitude,
];
const YANDEX_MAPS_URL = `https://yandex.ru/maps/?pt=${COORDINATES[1]},${COORDINATES[0]}&z=16&l=map`;
const YANDEX_MAPS_EMBED_URL = `https://yandex.ru/map-widget/v1/?ll=${COORDINATES[1]}%2C${COORDINATES[0]}&z=16&pt=${COORDINATES[1]}%2C${COORDINATES[0]}&l=map`;
const [latitude, longitude] = COORDINATES;
const osmParams = new URLSearchParams({
  bbox: [longitude - 0.006, latitude - 0.003, longitude + 0.006, latitude + 0.003]
    .map((coordinate) => coordinate.toFixed(6))
    .join(','),
  layer: 'mapnik',
  marker: `${latitude},${longitude}`,
});
const OPEN_STREET_MAP_URL = `https://www.openstreetmap.org/export/embed.html?${osmParams}`;
const TWO_GIS_MAPS_URL = 'https://go.2gis.com/7ovTn';

// Avoid starting external navigation before React has hydrated.
const subscribe = () => () => undefined;
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function ContactMap() {
  const isHydrated = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
  const [provider, setProvider] = useState<'yandex' | 'osm'>('yandex');
  const isYandex = provider === 'yandex';

  return (
    <div
      data-testid="contacts-map"
      className="bg-card ring-foreground/20 flex flex-col gap-4 rounded-lg p-4 shadow-2xl/20"
    >
      <div className="relative min-h-75 flex-1">
        {isHydrated ? (
          <iframe
            key={provider}
            data-testid="contacts-map-frame"
            title={isYandex ? 'Башавтостекло на Яндекс Картах' : 'Башавтостекло на OpenStreetMap'}
            src={isYandex ? YANDEX_MAPS_EMBED_URL : OPEN_STREET_MAP_URL}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            className="h-full min-h-75 w-full overflow-hidden rounded-lg border-0"
          />
        ) : (
          <div className="bg-muted text-muted-foreground flex min-h-75 items-center justify-center rounded-lg p-4 text-center text-sm">
            Карта: {companyData.address.display}
          </div>
        )}
      </div>

      {isHydrated && (
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="text-muted-foreground">Карта не отображается?</span>
          <button
            type="button"
            onClick={() => setProvider(isYandex ? 'osm' : 'yandex')}
            className="text-foreground hover:text-primary underline underline-offset-4"
          >
            {isYandex ? 'Показать OpenStreetMap' : 'Вернуться к Яндекс Картам'}
          </button>
        </div>
      )}

      {/* Кнопки */}
      <div className="flex flex-wrap gap-2">
        <a
          href={YANDEX_MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-foreground text-background hover:bg-foreground/90 rounded-full px-4 py-2 text-sm font-medium transition-colors"
        >
          Открыть в Яндекс Картах
        </a>
        <a
          href={TWO_GIS_MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-foreground text-background hover:bg-foreground/90 rounded-full px-4 py-2 text-sm font-medium transition-colors"
        >
          Открыть в 2ГИС
        </a>
        <span className="bg-foreground/10 text-foreground/70 rounded-full px-4 py-2 text-sm">
          ул. Дмитрия Донского, 50а
        </span>
      </div>
    </div>
  );
}
