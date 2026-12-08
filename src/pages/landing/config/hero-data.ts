import {
  BreadcrumbLinkItem,
  HeroSecondaryInfoItem,
  HighlightItem,
  HighlightPerk,
} from '../models/types';

export const breadcrumbLinks: BreadcrumbLinkItem[] = [
  {
    id: 1,
    label: 'АВТОСТЁКЛА',
    href: '#services',
  },
  {
    id: 2,
    label: 'ТОНИРОВКА',
    href: '#services',
  },
  {
    id: 3,
    label: 'ПЛЁНКИ',
    href: '#services',
  },
  {
    id: 4,
    label: 'КОНДИЦИОНЕРЫ',
    href: '#services',
  },
] as const;

export const secondaryInfoItems: HeroSecondaryInfoItem[] = [
  {
    id: 1,
    label: 'ул. Дмитрия Донского, 50а',
  },
  {
    id: 2,
    label: 'Ежедневно 10:00–20:00',
  },
  {
    id: 3,
    label: 'Гарантия на работы',
  },
] as const;

export const highlightItems: HighlightItem[] = [
  {
    id: 1,
    displayIndex: '01',
    title: 'Замена стёкол',
    description: 'Установка от 1 часа. Гарантия на работу 1 год.',
  },
  {
    id: 2,
    displayIndex: '02',
    title: 'Ремонт сколов',
    description: 'Заполняем сколы прозрачным полимером. От 10 минут.',
  },
  {
    id: 3,
    displayIndex: '03',
    title: 'Тонировка',
    description: 'Плёнки из США и Кореи с гарантией 5–10 лет.',
  },
] as const;

export const highlightPerks: HighlightPerk[] = [
  {
    id: 1,
    label: 'Чай и кофе',
  },
  {
    id: 2,
    label: 'Wi-Fi',
  },
  {
    id: 3,
    label: 'Печенье',
  },
] as const;
