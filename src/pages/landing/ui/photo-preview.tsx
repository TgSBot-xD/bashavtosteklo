'use client';

import { Maximize2 } from 'lucide-react';
import { useRef, useState } from 'react';

import { PhotoViewport } from './photo-viewport';

import { cn } from 'shared/lib';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from 'shared/ui';

import type { ReactNode } from 'react';

type PhotoPreviewProps = {
  src: string;
  alt: string;
  children: ReactNode;
  className?: string;
};

export function PhotoPreview({ src, alt, children, className }: PhotoPreviewProps) {
  const interaction = useRef<'pointer' | 'keyboard'>('keyboard');
  const [hideFocusRing, setHideFocusRing] = useState(false);

  const handlePointerInteraction = () => {
    interaction.current = 'pointer';
  };

  const handleKeyboardInteraction = () => {
    interaction.current = 'keyboard';
  };

  // Radix restores focus to the trigger on close. Keep it, but only show
  // the focus indicator after keyboard interaction.
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label={`Увеличить фото: ${alt}`}
          onPointerDown={handlePointerInteraction}
          onKeyDown={() => {
            handleKeyboardInteraction();
            setHideFocusRing(false);
          }}
          onBlur={() => setHideFocusRing(false)}
          className={cn(
            'absolute inset-0 w-full cursor-zoom-in overflow-hidden rounded-lg after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] focus-visible:outline-none',
            !hideFocusRing &&
              'focus-visible:after:outline-ring focus-visible:after:outline-2 focus-visible:after:-outline-offset-2',
            className,
          )}
        >
          {children}
          <span className="absolute right-2 bottom-2 rounded-full bg-black/70 p-2 text-white">
            <Maximize2 className="size-4" aria-hidden="true" />
          </span>
        </button>
      </DialogTrigger>
      <DialogContent
        onPointerDownCapture={handlePointerInteraction}
        onPointerDownOutside={handlePointerInteraction}
        onKeyDownCapture={handleKeyboardInteraction}
        onEscapeKeyDown={handleKeyboardInteraction}
        onCloseAutoFocus={() => setHideFocusRing(interaction.current === 'pointer')}
        className="flex h-[92dvh] w-[96vw] max-w-none flex-col gap-3 p-3 sm:max-w-none"
      >
        <DialogTitle className="pr-10 text-sm leading-normal sm:text-base">{alt}</DialogTitle>
        <PhotoViewport src={src} alt={alt} />
        <DialogDescription className="text-center text-xs">
          <span className="hidden sm:inline">
            Увеличивайте фото колесом мыши или клавишами +/−. Перемещайте мышью или стрелками. 0 —
            сброс.
          </span>
          <span className="sm:hidden">
            Разведите два пальца, чтобы увеличить фото. Перетаскивайте фото пальцем.
          </span>
        </DialogDescription>
      </DialogContent>
    </Dialog>
  );
}
