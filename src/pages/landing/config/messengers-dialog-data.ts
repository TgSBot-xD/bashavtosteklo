import { companyData } from './company-data';

export const messengers = [
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    href: `https://wa.me/${companyData.phone.messenger}`,
    color: 'bg-green-500/80 hover:bg-green-600/80',
  },
  // {
  //   id: 'telegram',
  //   name: 'Telegram',
  //   href: `https://t.me/+${PHONE_NUMBER}`,
  //   color: 'bg-blue-500/80 hover:bg-blue-600/80 dark:bg-blue-500/60 dark:hover:bg-blue-600/80',
  // },
  // {
  //   id: 'max',
  //   name: 'MAX',
  //   href: `https://max.ru/u/f9LHodD0cOLQytlczxSzg6n-YrubJT-Ih5ZjFZKxIAPdnOllGUHI3ZcJF_k`,
  //   color: 'bg-purple-500/80 hover:bg-purple-600/80',
  // },
] as const;
