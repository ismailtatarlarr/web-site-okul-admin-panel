import { useEffect, useMemo, useState } from 'react';
import { X } from 'lucide-react';
import { DEFAULT_POPUPS } from '../lib/cmsService';
import { useIsMobile } from '../lib/useIsMobile';
import { CmsImage } from './CmsMedia';

const seenKey = (id: string) => `okul_popup_${id}`;

function wasSeen(id: string): boolean {
  try {
    return sessionStorage.getItem(seenKey(id)) === '1';
  } catch {
    return false;
  }
}

export default function SitePopup({ place }: { place: 'home' | 'campus' }) {
  const isMobile = useIsMobile();
  const popup = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10);
    const wanted = place === 'home' ? 'Ana sayfa' : 'Kampüs sayfaları';
    return DEFAULT_POPUPS.find(
      (p) =>
        p.isActive &&
        (p.place === wanted || p.place === 'Tüm sayfalar') &&
        (!p.startDate || p.startDate <= today) &&
        (!p.endDate || today <= p.endDate) &&
        !wasSeen(p.id)
    );
  }, [place]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!popup) return;
    const t = window.setTimeout(() => setOpen(true), 700);
    return () => window.clearTimeout(t);
  }, [popup]);

  const close = () => {
    setOpen(false);
    if (popup) {
      try {
        sessionStorage.setItem(seenKey(popup.id), '1');
      } catch {
        /* gizli sekmede kayit tutulamayabilir */
      }
    }
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (!popup || !open) return null;

  const image = (isMobile && popup.mobileImage) || popup.image;
  const href = popup.buttonHref.trim();
  const external = /^https?:\/\//i.test(href);
  const hasText = Boolean(popup.title || popup.text || (popup.buttonLabel && href));

  const img = image ? (
    <CmsImage src={image} alt={popup.title || 'Duyuru'} className="block w-full h-auto max-h-[75vh] object-contain bg-[#F8F9FA]" />
  ) : null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={close}
      role="dialog"
      aria-modal="true"
      aria-label={popup.title || 'Duyuru'}
    >
      <div
        className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-3xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={close}
          aria-label="Kapat"
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white/90 hover:bg-white shadow flex items-center justify-center text-[#212529] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
        {img && (href && !popup.buttonLabel ? (
          <a href={href} target={external ? '_blank' : undefined} rel="noreferrer" onClick={close}>
            {img}
          </a>
        ) : (
          img
        ))}
        {hasText && (
          <div className="p-6 sm:p-7">
            {popup.title && <h2 className="text-xl sm:text-2xl font-extrabold text-[#212529] pr-8">{popup.title}</h2>}
            {popup.text && (
              <p className="mt-3 text-sm sm:text-base text-[#495057] leading-relaxed whitespace-pre-line">{popup.text}</p>
            )}
            {popup.buttonLabel && href && (
              <a
                href={href}
                target={external ? '_blank' : undefined}
                rel="noreferrer"
                onClick={close}
                className="mt-5 inline-flex items-center justify-center px-6 py-3 rounded-2xl bg-[#DA2128] hover:bg-[#B91C22] text-white text-sm font-bold transition-colors"
              >
                {popup.buttonLabel}
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
