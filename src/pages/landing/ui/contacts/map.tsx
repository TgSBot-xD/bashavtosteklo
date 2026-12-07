import { companyData } from '../../config/company-data';

const COORDINATES: [number, number] = [
  companyData.coordinates.latitude,
  companyData.coordinates.longitude,
];
const YANDEX_MAPS_URL = `https://yandex.ru/maps/?pt=${COORDINATES[1]},${COORDINATES[0]}&z=16&l=map`;
const YANDEX_MAPS_EMBED_URL = `https://yandex.ru/map-widget/v1/?ll=${COORDINATES[1]}%2C${COORDINATES[0]}&z=16&pt=${COORDINATES[1]}%2C${COORDINATES[0]}&l=map`;
const TWO_GIS_MAPS_URL = `https://2gis.ru/ufa/geo/${COORDINATES[1]},${COORDINATES[0]}`;

export function ContactMap() {
  return (
    <div
      data-testid="contacts-map"
      className="bg-card ring-foreground/20 flex flex-col gap-4 rounded-lg p-4 shadow-2xl/20"
    >
      <div className="relative min-h-75 flex-1">
        <iframe
          data-testid="contacts-map-frame"
          title="Башавтостекло на Яндекс Картах"
          src={YANDEX_MAPS_EMBED_URL}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full min-h-75 w-full overflow-hidden rounded-lg border-0"
        />
      </div>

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
          точка: Донского 50а
        </span>
      </div>
    </div>
  );
}
