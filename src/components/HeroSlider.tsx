import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CmsImage } from './CmsMedia';
import { useIsMobile } from '../lib/useIsMobile';

export interface HeroSliderItem {
  id: string;
  image: string;
  mobileImage?: string;
  video?: string;
  mobileVideo?: string;
  onlyImage?: boolean;
  href?: string;
  alt: string;
}

const DURATION = 6500;

// Yalnızca dosya adı verilirse sitenin videos klasöründen okunur.
function videoSrc(v: string | undefined): string {
  const s = (v || '').trim();
  if (!s) return '';
  if (/^(https?:|\/|\.\/|blob:|data:)/i.test(s)) return s;
  return `./videos/${s}`;
}

// Tam ekran görsel slayt: telefon/bilgisayar görseli, oklar, ilerleme çubuğu, kaydırma.
export default function HeroSlider({
  items,
  fallbackImage,
  renderContent,
  bottomSlot,
}: {
  items: HeroSliderItem[];
  fallbackImage?: string;
  renderContent?: (index: number) => React.ReactNode;
  bottomSlot?: React.ReactNode;
}) {
  const isMobile = useIsMobile();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const startX = useRef<number | null>(null);
  const count = items.length;

  useEffect(() => {
    if (index >= count) setIndex(0);
  }, [count, index]);

  useEffect(() => {
    if (paused || count <= 1) return;
    const t = window.setTimeout(() => setIndex((i) => (i + 1) % count), DURATION);
    return () => window.clearTimeout(t);
  }, [paused, count, index]);

  const go = (d: number) => setIndex((i) => (i + d + count) % count);

  const onPointerDown = (e: React.PointerEvent) => {
    if ((e.target as Element).closest('a, button')) return;
    startX.current = e.clientX;
  };
  const onPointerUp = (e: React.PointerEvent) => {
    if (startX.current === null) return;
    const delta = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(delta) > 45 && count > 1) go(delta < 0 ? 1 : -1);
  };

  const current = items[index] ?? items[0];
  const href = current?.onlyImage ? (current.href || '').trim() : '';

  return (
    <section
      className="relative w-full h-[calc(100svh-7.5rem)] min-h-[520px] max-h-[1000px] overflow-hidden bg-[#1D2126] select-none touch-pan-y"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      aria-roledescription="carousel"
    >
      {items.map((item, idx) => {
        const active = idx === index;
        return (
          <div
            key={item.id}
            aria-hidden={!active}
            className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
              active ? 'opacity-100 z-[1]' : 'opacity-0 z-0'
            }`}
          >
            <CmsImage
              src={(isMobile && item.mobileImage) || item.image}
              fallbackSrc={fallbackImage}
              alt={item.alt}
              draggable={false}
              className={`w-full h-full object-cover ${active && !item.onlyImage ? 'animate-hero-ken-burns' : ''}`}
            />
            {active && videoSrc((isMobile && item.mobileVideo) || item.video) && (
              <video
                key={(isMobile && item.mobileVideo) || item.video}
                src={videoSrc((isMobile && item.mobileVideo) || item.video)}
                className="absolute inset-0 w-full h-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-hidden="true"
              />
            )}
            {!item.onlyImage && (
              <>
                <div className="absolute inset-0 bg-gradient-to-r from-[#16191D]/90 via-[#212529]/60 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/50 to-transparent" />
              </>
            )}
          </div>
        );
      })}

      {href && href !== '#' && (
        <a
          href={href}
          target={/^https?:\/\//i.test(href) ? '_blank' : undefined}
          rel="noreferrer"
          aria-label={current.alt}
          className="absolute inset-0 z-[2]"
        />
      )}

      {renderContent && current && !current.onlyImage && (
        <div className="relative z-[3] h-full max-w-7xl mx-auto px-14 sm:px-16 lg:px-20 flex items-center pb-16">
          <div key={current.id} className="w-full animate-hero-content-in">
            {renderContent(index)}
          </div>
        </div>
      )}

      {count > 1 && (
        <>
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Önceki slayt"
            className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-[4] w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/25 hover:bg-[#DA2128] backdrop-blur border border-white/30 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Sonraki slayt"
            className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-[4] w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/25 hover:bg-[#DA2128] backdrop-blur border border-white/30 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
          <div className="absolute bottom-5 inset-x-0 z-[4] flex justify-center gap-2" role="tablist" aria-label="Slaytlar">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === index}
                aria-label={`Slayt ${idx + 1}`}
                onClick={() => setIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === index ? 'w-8 bg-white' : 'w-2 bg-white/50 hover:bg-white/80'
                }`}
              />
            ))}
          </div>
          <div className="absolute bottom-0 inset-x-0 z-[4] h-1 bg-white/20">
            <div
              key={`${index}-${paused}`}
              className="h-full bg-[#DA2128] origin-left"
              style={{
                animation: paused ? 'none' : `okul-hero-progress ${DURATION}ms linear forwards`,
                transform: paused ? 'scaleX(0)' : undefined,
              }}
            />
          </div>
        </>
      )}
      {bottomSlot}
    </section>
  );
}
