import { Menu, X } from 'lucide-react';
import { useMetrica } from 'next-yandex-metrica';
import { useState } from 'react';

import { renderNavigationList } from './navigation-panel';
import { companyData } from '../../config/company-data';
import { SectionId } from '../../lib/use-active-section';
import { MessengersDialog } from '../messengers-dialog';

import {
  ButtonLink,
  NavigationMenu,
  NavigationMenuList,
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from 'shared/ui';

interface SheetNavigationPanelProps {
  readonly sideOfSidebar: 'right' | 'bottom' | 'left' | 'top';
  readonly activeSection?: SectionId | null;
}

export function SheetNavigationPanel({ sideOfSidebar, activeSection }: SheetNavigationPanelProps) {
  const { reachGoal } = useMetrica();
  const [sheetPanel, setSheetPanel] = useState(false);

  const closeSheet = () => {
    setSheetPanel(false);
  };

  const handleSheetOpenChange = (open: boolean) => {
    setSheetPanel(open);
    if (open) {
      reachGoal('mobile_menu_open');
    }
  };

  const handleNavClick = () => {
    closeSheet();
  };

  const handleOnlineBookingClick = () => {
    reachGoal('online_booking_click', { location: 'mobile_menu' });
    closeSheet();
  };

  const handlePhoneClick = () => {
    reachGoal('phone_click', { location: 'mobile_menu' });
    closeSheet();
  };

  return (
    <div className="flex items-center xl:hidden">
      <Sheet open={sheetPanel} onOpenChange={handleSheetOpenChange}>
        <SheetTrigger
          data-testid="header-sheet-mobile-trigger"
          aria-label="Открыть меню"
          className="border-foreground/20 h-max rounded-sm border p-3"
        >
          <Menu aria-hidden="true" className="h-auto w-5" />
        </SheetTrigger>
        <SheetContent
          data-testid="header-sheet-mobile-content"
          showCloseButton={false}
          side={sideOfSidebar}
          className="flex"
        >
          <SheetHeader>
            <SheetTitle asChild>
              <span>БАШАВТОСТЕКЛО</span>
            </SheetTitle>
          </SheetHeader>
          <SheetFooter className="flex items-center gap-10 md:gap-10">
            {/* Отвечает за навигацию на панели Меню */}
            <NavigationMenu>
              <NavigationMenuList className="flex flex-col gap-2 md:gap-4">
                {renderNavigationList({ onClick: handleNavClick, activeSection })}
              </NavigationMenuList>
            </NavigationMenu>

            {/* Отвечает за контакты компании на панели Меню */}
            <div className="flex w-full flex-col gap-4">
              <ButtonLink
                variant="default"
                href="#form"
                className="w-full p-6 md:hidden"
                onClick={handleOnlineBookingClick}
              >
                Оставить заявку
              </ButtonLink>
              <ButtonLink
                variant="secondary"
                href={`tel:${companyData.phone.international}`}
                className="dark:bg-secondary/40 dark:text-foreground/90 lg:hidden"
                onClick={handlePhoneClick}
              >
                Позвонить
              </ButtonLink>
              <MessengersDialog />
            </div>

            {/* Отвечает за кнопку закрытия на панели */}
            <SheetClose
              data-testid="header-sheet-mobile-close-button"
              aria-label="Закрыть меню"
              className="flex self-end"
            >
              <X aria-hidden="true" />
            </SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  );
}
