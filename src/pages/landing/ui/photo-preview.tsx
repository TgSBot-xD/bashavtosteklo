'use client';

import { Maximize2 } from 'lucide-react';

import { PhotoViewport } from './photo-viewport';

import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from 'shared/ui';

import type { ReactNode } from 'react';

type PhotoPreviewProps = {
  src: string;
  alt: string;
  children: ReactNode;
};

export function PhotoPreview({ src, alt, children }: PhotoPreviewProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label={`Увеличить фото: ${alt}`}
          className="focus-visible:ring-ring absolute inset-0 w-full cursor-zoom-in rounded-lg focus-visible:ring-2 focus-visible:outline-none"
        >
          {children}
          <span className="absolute right-2 bottom-2 rounded-full bg-black/70 p-2 text-white">
            <Maximize2 className="size-4" aria-hidden="true" />
          </span>
        </button>
      </DialogTrigger>
      <DialogContent className="flex h-[92dvh] w-[96vw] max-w-none flex-col gap-3 p-3 sm:max-w-none">
        <DialogTitle className="pr-10 text-sm leading-normal sm:text-base">{alt}</DialogTitle>
        <PhotoViewport src={src} alt={alt} />
        <DialogDescription className="text-center text-xs">
          <span className="hidden sm:inline">
            Колесо мыши — масштаб, перетаскивание — перемещение. Клавиши +/−, стрелки и 0.
          </span>
          <span className="sm:hidden">
            Разведите два пальца для увеличения, потяните для перемещения.
          </span>
        </DialogDescription>
      </DialogContent>
    </Dialog>
  );
}
