import {useEffect, type CSSProperties} from 'react';
import {FACTURAGO_LANDING_DATA} from '../data/landingPage';
import {isFullBleedBlock, resolveFontFamilyCss} from '../utils/blockDefaults';
import {initFacebookPixels} from '../utils/pixel';
import {PageBlockRenderer} from './PageBlockRenderer';

export function PublicLandingView() {
  const data = FACTURAGO_LANDING_DATA;

  useEffect(() => {
    document.title = data.page.title;
    const activeIds =
      data.effectivePixelIds && data.effectivePixelIds.length > 0
        ? data.effectivePixelIds
        : data.effectivePixelId
          ? [data.effectivePixelId]
          : [];
    if (activeIds.length > 0) {
      initFacebookPixels(activeIds);
    }
  }, [data]);

  const maxWidthClass = {
    '760': 'max-w-[760px]',
    '960': 'max-w-[960px]',
    '1140': 'max-w-[1140px]',
  }[data.page.maxWidth || '960'];

  const pageFont = resolveFontFamilyCss(data.page.fontFamily);
  const firstBlock = data.page.blocks[0];
  const lastBlock = data.page.blocks[data.page.blocks.length - 1];
  const firstIsFullBleed = isFullBleedBlock(firstBlock);
  const lastIsFullBleed = isFullBleedBlock(lastBlock);
  const lastIsRoyalBlue =
    (lastBlock?.type === 'form' && lastBlock.data.surfaceTheme === 'royal_blue') ||
    (lastBlock?.type === 'features' && lastBlock.data.surfaceTheme === 'royal_blue') ||
    (lastBlock?.type === 'pricing' && lastBlock.data.surfaceTheme === 'royal_blue') ||
    (lastBlock?.type === 'faq' && lastBlock.data.surfaceTheme === 'royal_blue') ||
    (lastBlock?.type === 'hero_showcase' && lastBlock.data.theme === 'royal_blue');

  return (
    <div
      dir={data.page.dir || 'auto'}
      style={
        {
          backgroundColor: data.page.canvasBg || '#FFFFFF',
          ...(pageFont ? {'--page-font': pageFont} : {}),
        } as CSSProperties
      }
      className="min-h-screen flex flex-col relative overflow-x-hidden landing-font-scope"
    >
      <main className="flex-1 w-full">
        <div
          className={`${firstIsFullBleed ? 'pt-0' : 'pt-8 sm:pt-12'} ${
            lastIsFullBleed ? 'pb-0' : 'pb-10 sm:pb-16'
          }`}
        >
          {data.page.blocks.map((block) => {
            const isFull = isFullBleedBlock(block);
            const innerContainer = `${maxWidthClass} mx-auto px-4 sm:px-8`;
            return (
              <div
                key={block.id}
                className={isFull ? 'w-full' : innerContainer}
              >
                <PageBlockRenderer
                  block={block}
                  pageId={data.page.id}
                  effectivePixelId={data.effectivePixelId}
                  effectivePixelIds={data.effectivePixelIds}
                  paymentUrl={data.paymentUrl}
                  fullBleed={isFull}
                  innerContainerClass={innerContainer}
                />
              </div>
            );
          })}
        </div>
      </main>

      <footer
        className={`py-6 px-4 sm:px-6 ${
          lastIsRoyalBlue
            ? 'bg-[#03153D] border-t border-cyan-400/20 text-blue-200/80'
            : 'border-t border-slate-100 text-slate-400'
        }`}
      >
        <div
          className={`${maxWidthClass} mx-auto flex items-center justify-center text-xs`}
        >
          <span className="font-medium">
            © {new Date().getFullYear()} {data.brandName} — جميع الحقوق محفوظة
          </span>
        </div>
      </footer>
    </div>
  );
}
