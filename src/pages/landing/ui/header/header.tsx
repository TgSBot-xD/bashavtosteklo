'use client';

import { useMetrica } from 'next-yandex-metrica';

import { NavigationPanel } from './navigation-panel';
import { SheetNavigationPanel } from './sheet-navigation-panel';
import { Trademark } from './trademark';
import { companyData } from '../../config/company-data';
import { useActiveSection } from '../../lib/use-active-section';
import { useScrolledDisplay } from '../../lib/use-scrolled-display';

import { cn } from 'shared/lib';
import { ButtonLink, Divider } from 'shared/ui';

export function Header() {
  const { reachGoal } = useMetrica();
  const isScrolled = useScrolledDisplay();
  const activeSection = useActiveSection();

  return (
    <header
      data-testid="header"
      className={cn(
        `sticky top-0 z-50 flex w-full max-w-full flex-col ${isScrolled ? 'backdrop-blur-sm' : ''} `,
      )}
    >
      <div
        data-testid="background"
        className="flex w-full flex-row p-2 px-4 md:py-6 md:pb-4 lg:px-0 xl:m-auto xl:py-4"
      >
        <div className="m-auto flex w-full justify-between md:items-center lg:max-w-4xl xl:max-w-5xl 2xl:max-w-7xl">
          <div className="flex xl:w-1/5">
            <Trademark />
          </div>
          <div className="flex self-center xl:w-1/3">
            <NavigationPanel activeSection={activeSection} />
          </div>
          <div
            data-testid="company-contact"
            className="flex items-center gap-8 xl:w-1/4 xl:justify-end xl:gap-2"
          >
            <ButtonLink
              variant="link"
              href={`tel:${companyData.phone.international}`}
              className="dark:text-foreground/80 text-foreground/80 hover:ring-foreground/20 hidden hover:no-underline hover:ring lg:flex xl:text-base dark:hover:ring-0"
              onClick={() => reachGoal('phone_click', { location: 'header' })}
            >
              {companyData.phone.compactDisplay}
            </ButtonLink>
            <ButtonLink
              href="#form"
              className="hidden md:flex lg:p-5 xl:text-base"
              onClick={() => reachGoal('online_booking_click', { location: 'header' })}
            >
              Оставить заявку
            </ButtonLink>
            <SheetNavigationPanel sideOfSidebar="right" activeSection={activeSection} />
          </div>
        </div>
      </div>
      <Divider className={cn(`${isScrolled ? 'flex' : 'hidden'}`)} />
    </header>
  );
}
