import { ExampleWorkItem } from '../models/types';
import booking from 'public/examples-work/booking.webp';
import chipRepair from 'public/examples-work/chip-repair.webp';
import placingTheWindshield from 'public/examples-work/placing-the-windshield.webp';
import tinting from 'public/examples-work/tinting.webp';

export const examplesData: ExampleWorkItem[] = [
  {
    id: 1,
    title: 'Замена лобового стекла',
    description: 'Подбираем стекло по VIN и устанавливаем с гарантией.',
    image: {
      src: placingTheWindshield.src,
      alt: 'Процесс замены лобового стекла автомобиля в сервисе Башавтостекло',
      width: placingTheWindshield.width,
      height: placingTheWindshield.height,
    },
  },
  {
    id: 2,
    title: 'Ремонт сколов',
    description: 'Заполняем скол полимером, чтобы снизить риск появления трещин.',
    image: {
      src: chipRepair.src,
      alt: 'Ремонт скола на лобовом стекле полимерной заливкой',
      width: chipRepair.width,
      height: chipRepair.height,
    },
  },
  {
    id: 3,
    title: 'Тонировка',
    description: 'Подгоняем плёнку по форме стекла и обрабатываем края.',
    image: {
      src: tinting.src,
      alt: 'Тонировка боковых стёкол автомобиля плёнкой',
      width: tinting.width,
      height: tinting.height,
    },
  },
  {
    id: 4,
    title: 'Бронирование кузова и фар',
    description: 'Оклеиваем кузов и фары для защиты от сколов и дорожного песка.',
    image: {
      src: booking.src,
      alt: 'Бронирование фар и кузова автомобиля защитной плёнкой',
      width: booking.width,
      height: booking.height,
    },
  },
];
