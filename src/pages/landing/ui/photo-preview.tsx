'use client';

import { Maximize2 } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

import { Dialog, DialogContent, DialogTitle, DialogTrigger } from 'shared/ui';

import type { ReactNode } from 'react';

type PhotoPreviewProps = {
  src: string;
  alt: string;
  children: ReactNode;
};

export function PhotoPreview({ src, alt, children }: PhotoPreviewProps) {
  const [zoomed, setZoomed] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <Dialog
      onOpenChange={() => {
        setZoomed(false);
        setFailed(false);
      }}
    >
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
      <DialogContent
        aria-describedby={undefined}
        className="flex h-[92dvh] w-[96vw] max-w-none flex-col gap-3 p-3 sm:max-w-none"
      >
        <DialogTitle className="pr-10 text-sm leading-normal sm:text-base">{alt}</DialogTitle>
        <div className="min-h-0 flex-1 overflow-auto rounded-md bg-black">
          {failed ? (
            <p role="status" className="flex h-full items-center justify-center p-4 text-white">
              Изображение недоступно
            </p>
          ) : (
            <div className={zoomed ? 'relative h-[200%] w-[200%]' : 'relative h-full w-full'}>
              <Image
                src={src}
                alt={alt}
                fill
                sizes="100vw"
                className="object-contain"
                data-testid="photo-preview-image"
                onError={() => setFailed(true)}
              />
            </div>
          )}
        </div>
        <button
          type="button"
          aria-pressed={zoomed}
          disabled={failed}
          onClick={() => setZoomed((value) => !value)}
          className="bg-muted text-foreground hover:bg-accent rounded-md px-4 py-2 text-sm disabled:opacity-50"
        >
          {zoomed ? 'Уместить на экране' : 'Увеличить ×2'}
        </button>
      </DialogContent>
    </Dialog>
  );
}
