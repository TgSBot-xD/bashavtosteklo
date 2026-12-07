import { HeroCollage } from './hero-collage';
import { HeroContent } from './hero-content';
import { HighlightsPanel } from './highlights-panel';

import { Divider } from 'shared/ui';

export function HeroSection() {
  return (
    <section
      data-testid="hero-section"
      className="flex w-full flex-col gap-5 px-4 md:gap-6 md:px-5 lg:max-w-4xl lg:px-0 xl:max-w-5xl xl:gap-8 2xl:max-w-7xl"
    >
      <div className="grid w-full grid-cols-1 gap-5 md:gap-6 xl:grid-cols-2 xl:gap-8">
        <HeroContent />
        <HeroCollage />
        <HighlightsPanel />
      </div>
      <Divider />
    </section>
  );
}
