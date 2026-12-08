import React, { useEffect, useMemo, useState } from 'react';
import { Download, ExternalLink, FileText, Image as ImageIcon, X } from 'lucide-react';
import { MEDIA_LIBRARY } from '../lib/cmsService';

const BUNDLED_ASSET_MODULES = import.meta.glob('../assets/images/*', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const BUNDLED_IMAGE_MAP: Record<string, string> = Object.entries(BUNDLED_ASSET_MODULES).reduce(
  (acc, [modPath, resolved]) => {
    const fileName = modPath.split('/').pop() || '';
    if (fileName) {
      acc[`/src/assets/images/${fileName}`] = resolved;
      acc[`./assets/images/${fileName}`] = resolved;
      acc[fileName] = resolved;
    }
    return acc;
  },
  {} as Record<string, string>
);

export function normalizeStaticMediaSrc(src: string | undefined | null): string {
  const raw = (src || '').trim();
  if (!raw) return '';
  if (BUNDLED_IMAGE_MAP[raw]) {
    return BUNDLED_IMAGE_MAP[raw];
  }
  if (raw.startsWith('./assets/')) {
    return `/${raw.slice(2)}`;
  }
  return raw;
}

export function useResolvedMediaUrl(url: string | undefined | null): {
  resolvedUrl: string;
  loading: boolean;
} {
  const resolvedUrl = useMemo(() => normalizeStaticMediaSrc(url), [url]);
  return { resolvedUrl, loading: false };
}

interface CmsImageProps extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src: string | undefined | null;
  fallbackSrc?: string;
}

export const CmsImage: React.FC<CmsImageProps> = ({
  src,
  fallbackSrc = MEDIA_LIBRARY[0].url,
  alt = '',
  className,
  ...rest
}) => {
  const { resolvedUrl } = useResolvedMediaUrl(src);
  const normalizedFallback = useMemo(() => normalizeStaticMediaSrc(fallbackSrc), [fallbackSrc]);
  const [primaryFailed, setPrimaryFailed] = useState(false);
  const [fallbackFailed, setFallbackFailed] = useState(false);

  useEffect(() => {
    setPrimaryFailed(false);
    setFallbackFailed(false);
  }, [src, resolvedUrl, normalizedFallback]);

  const effectiveSrc =
    !primaryFailed && resolvedUrl
      ? resolvedUrl
      : !fallbackFailed && normalizedFallback
        ? normalizedFallback
        : '';

  if (!effectiveSrc) {
    return (
      <div
        className={`bg-gray-100 text-gray-400 flex items-center justify-center ${className || ''}`}
        role="img"
        aria-label={alt}
      >
        <ImageIcon className="w-5 h-5" />
      </div>
    );
  }

  return (
    <img
      src={effectiveSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => {
        if (!primaryFailed && resolvedUrl) {
          setPrimaryFailed(true);
        } else {
          setFallbackFailed(true);
        }
      }}
      className={className}
      {...rest}
    />
  );
};

export const PdfPreviewModal: React.FC<{
  url: string;
  title?: string;
  onClose: () => void;
}> = ({ url, title, onClose }) => {
  const { resolvedUrl } = useResolvedMediaUrl(url);
  const downloadName =
    (title ? `${title.replace(/[^\w\sçğıöşüÇĞİÖŞÜ.-]/gi, '').trim()}.pdf` : '') || 'dokuman.pdf';

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-5xl w-full h-[88vh] flex flex-col overflow-hidden shadow-2xl border border-gray-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 bg-[#212529] text-white flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#DA2128] flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4 text-white" />
            </div>
            <div className="text-sm font-extrabold truncate">{title || 'PDF Dokümanı'}</div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {resolvedUrl && (
              <>
                <a
                  href={resolvedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold items-center gap-1.5 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Yeni Sekmede Aç</span>
                </a>
                <a
                  href={resolvedUrl}
                  download={downloadName}
                  className="px-4 py-2 rounded-xl bg-[#DA2128] hover:bg-[#B0171D] text-white text-xs font-bold flex items-center gap-1.5 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>PDF İndir</span>
                </a>
              </>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Kapat"
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-[#F3F5F8] flex items-center justify-center overflow-hidden">
          {!resolvedUrl ? (
            <div className="text-center p-8 space-y-2">
              <FileText className="w-10 h-10 text-gray-400 mx-auto" />
              <div className="font-bold text-[#212529]">PDF dokümanı bulunamadı</div>
              <p className="text-xs text-gray-500">Dosya silinmiş veya bağlantı geçersiz olabilir.</p>
            </div>
          ) : (
            <object
              data={resolvedUrl}
              type="application/pdf"
              aria-label={title || 'PDF Önizleme'}
              className="w-full h-full bg-white"
            >
              <iframe
                src={resolvedUrl}
                title={title || 'PDF Önizleme'}
                className="w-full h-full border-0 bg-white"
              />
            </object>
          )}
        </div>
      </div>
    </div>
  );
};
