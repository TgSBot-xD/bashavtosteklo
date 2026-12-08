import { MoveRight } from 'lucide-react';

import { Breadcrumbs } from './breadcrumbs';
import { companyData } from '../../config/company-data';
import { secondaryInfoItems } from '../../config/hero-data';
import { MessengersDialog } from '../messengers-dialog';

import { ButtonLink } from 'shared/ui';

export function HeroContent() {
  return (
    <section
      data-testid="hero-content"
      className="flex w-full min-w-0 flex-col gap-4 md:gap-6 xl:col-start-1 xl:row-start-1 xl:self-end"
    >
      <Breadcrumbs />
      <div className="flex flex-col justify-center gap-3 md:gap-4">
        <h1 className="text-foreground flex text-3xl font-bold sm:text-4xl lg:text-6xl">
          Замена и ремонт автостёкол в Уфе
        </h1>
        <p className="flex max-w-xl text-base/6 text-wrap md:text-base lg:text-lg">
          Меняем автостёкла, ремонтируем сколы и трещины. Тонируем стёкла и оптику, оклеиваем кузов
          защитной плёнкой и заправляем кондиционеры.
        </p>
      </div>
      <section className="flex flex-col gap-4 md:gap-8 xl:gap-10">
        <div className="flex flex-col items-start gap-2 sm:flex-row sm:flex-wrap sm:items-center md:gap-6">
          <div className="flex flex-wrap items-center gap-3 md:gap-6">
            <ButtonLink
              href={`tel:${companyData.phone.international}`}
              variant="default"
              className="text-background h-max w-max cursor-alias rounded-full py-3 text-base hover:saturate-150 md:text-base"
            >
              Позвонить
            </ButtonLink>

            <MessengersDialog />
          </div>

          <ButtonLink variant="link" href="#services" className="px-0 md:px-4">
            Все услуги
            <MoveRight />
          </ButtonLink>
        </div>
        <div className="flex flex-wrap gap-2 md:gap-4">{renderSecondaryInfoItems()}</div>
      </section>
    </section>
  );
}

function renderSecondaryInfoItems() {
  return secondaryInfoItems.map(({ id, label }) => {
    return (
      <span
        className="flex w-max max-w-full items-center justify-center rounded-full border border-gray-500/40 bg-gray-500/20 px-3 py-2 text-xs md:text-base"
        key={id}
        data-testid={`secondary-info-${id}`}
      >
        {label}
      </span>
    );
  });
}
