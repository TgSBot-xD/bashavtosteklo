import Image from 'next/image';

import { PhotoPreview } from '../photo-preview';
import film from 'public/hero-collage/film.webp';
import glassRepair from 'public/hero-collage/glass-repair.webp';
import headlights from 'public/hero-collage/headlights.webp';

const photos = [
  {
    image: film,
    alt: 'Оклейка передней части автомобиля плёнкой',
    frame: 'col-span-2 aspect-video md:col-span-1 md:aspect-auto',
    fit: 'object-cover',
    sizes: '(max-width: 767px) 100vw, 40vw',
    loading: 'eager',
  },
  {
    image: headlights,
    alt: 'Фара до и после обработки',
    frame: 'aspect-square md:aspect-auto',
    fit: 'bg-card object-contain',
    sizes: '(max-width: 767px) 50vw, 30vw',
    loading: 'lazy',
  },
  {
    image: glassRepair,
    alt: 'Ремонт автостекла с помощью инжектора',
    frame: 'aspect-square md:aspect-auto',
    fit: 'object-cover',
    sizes: '(max-width: 767px) 50vw, 25vw',
    loading: 'lazy',
  },
] as const;

export function HeroCollage() {
  return (
    <section
      aria-label="Фотографии наших работ"
      data-testid="hero-collage"
      className="grid min-w-0 grid-cols-2 gap-2 md:auto-rows-[clamp(12rem,24vw,20rem)] md:grid-cols-[1.3fr_1fr_0.85fr] md:gap-3 xl:col-span-2 xl:col-start-1 xl:row-start-2"
    >
      {photos.map(({ image, alt, frame, fit, sizes, loading }) => (
        <div key={alt} className={`relative min-w-0 ${frame}`}>
          <PhotoPreview src={image.src} alt={alt}>
            <Image
              src={image}
              alt={alt}
              fill
              sizes={sizes}
              loading={loading}
              placeholder="blur"
              className={`rounded-lg ${fit}`}
            />
          </PhotoPreview>
        </div>
      ))}
    </section>
  );
}
