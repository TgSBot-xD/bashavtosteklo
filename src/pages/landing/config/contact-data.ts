import { companyData } from './company-data';
import { ContactInfoItem } from '../models/types';

export const serviceOptions = [
  'Замена стекол',
  'Ремонт сколов/трещин',
  'Тонирование стекол',
  'Тонирование оптики',
  'Бронирование пленкой',
  'Заправка кондиционера',
  'Другое',
] as const;

export const contactInfoData: ContactInfoItem[] = [
  {
    id: 1,
    title: 'Адрес',
    description: `${companyData.address.display}. Подъезд со стороны улицы Свободы.`,
  },
  {
    id: 2,
    title: 'График',
    description: companyData.openingHours,
  },
  {
    id: 3,
    title: 'Телефон',
    description: companyData.phone.display,
    href: `tel:${companyData.phone.international}`,
  },
  {
    id: 4,
    title: 'Почта',
    description: companyData.email,
    href: `mailto:${companyData.email}`,
  },
];
