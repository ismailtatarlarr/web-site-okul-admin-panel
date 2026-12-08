import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  BookOpen,
  Building2,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  Eye,
  FileText,
  FolderOpen,
  GraduationCap,
  Image as ImageIcon,
  Landmark,
  Layers,
  Mail,
  Megaphone,
  Newspaper,
  Plus,
  Settings,
  Sparkles,
  Trophy,
  Trash2,
  Upload,
  UserCog,
  Users,
  HeartHandshake,
  X,
  type LucideIcon,
} from 'lucide-react';
import { APPROACH_PILLARS, HR_BRANCHES, HR_POSITIONS } from '../data/schoolData';
import { SCHOLARSHIP_ITEMS, PROJECT_ITEMS } from '../data/burslarAndProjeler';
import { NATIONAL_COMPETITION_ITEMS } from '../data/ulusalYarismalar';
import { COMMUNITY_PROGRAMS, COMMUNITY_PROGRAM_INTRO } from '../data/toplumaFayda';
import {
  DEFAULT_CAMPUSES,
  DEFAULT_CORPORATE_ITEMS,
  DEFAULT_EDUCATION_MENU_ITEMS,
  DEFAULT_EDUCATION_STAGES,
  DEFAULT_HERO_SLIDES,
  DEFAULT_NEWS_ITEMS,
  DEFAULT_POPUPS,
  DEFAULT_SITE_CONFIG,
  campusPagesStore,
  getDefaultCampusAnnouncements,
  getDefaultCampusSite,
} from '../lib/cmsService';
import {
  clearDraft,
  saveDraft,
  type CampusPageContent,
  type ContentOverrides,
} from '../lib/contentStore';
import { normalizeStaticMediaSrc } from './CmsMedia';
import type { CmsCampus, SiteConfig } from '../types/cms';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Row = Record<string, any>;

type Full = Omit<Required<ContentOverrides>, 'siteConfig'> & { siteConfig: SiteConfig };

const PERSON = '/src/assets/images/kisi.svg';
const uid = () => `yeni-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;

/* ------------------------------------------------------------------ */
/* Türkçe etiketler ve alan kuralları                                  */
/* ------------------------------------------------------------------ */

const LABELS: Record<string, string> = {
  'heroSlides.image': 'Bilgisayar görseli',
  'slides.image': 'Bilgisayar görseli',
  'popups.image': 'Görsel',
  mobileImage: 'Telefon görseli (isteğe bağlı)',
  video: 'Video (isteğe bağlı)',
  mobileVideo: 'Telefon videosu (isteğe bağlı)',
  mapLocation: 'Haritada gösterilecek konum (adres veya enlem, boylam)',
  onlyImage: 'Yalnızca görseli göster (yazılar görselin içinde)',
  place: 'Nerede görünsün',
  text: 'Metin',
  buttonLabel: 'Düğme yazısı (boşsa görsele tıklanır)',
  buttonHref: 'Bağlantı',
  startDate: 'Başlangıç tarihi (boşsa hemen)',
  endDate: 'Bitiş tarihi (boşsa süresiz)',
  title: 'Başlık',
  subtitle: 'Alt başlık',
  eyebrow: 'Üst küçük yazı',
  label: 'Ad',
  name: 'Ad Soyad',
  role: 'Görev / Branş',
  image: 'Fotoğraf / Görsel',
  content: 'Metin (her satıra bir paragraf)',
  paragraphs: 'Paragraflar (her satıra bir paragraf)',
  bullets: 'Maddeler (her satıra bir madde)',
  bulletTitle: 'Madde listesi başlığı',
  closingParagraphs: 'Kapanış paragrafları',
  cards: 'Kartlar',
  description: 'Açıklama',
  rehberlikTabs: 'Rehberlik sekmeleri',
  stageTag: 'Kademe etiketi',
  focusPointsTitle: 'Odak noktaları başlığı',
  focusPoints: 'Odak noktaları (her satıra bir madde)',
  mefkureParagraphs: 'Mefkûre paragrafları',
  bizKimiz: 'Biz kimiz metni',
  ufkumuz: 'Ufkumuz metni',
  kulupler: 'Kulüpler metni',
  historyTimeline: 'Tarihçe',
  year: 'Yıl',
  members: 'Kişiler',
  author: 'Söz / müzik',
  youtubeUrl: 'YouTube bağlantısı',
  anthemVerses: 'Marş kıtaları',
  verse: 'Kıta (her satıra bir dize)',
  chorus: 'Nakarat (her satıra bir dize)',
  campusDelegations: 'Kampüs temsilcileri',
  campusName: 'Kampüs adı',
  students: 'Öğrenciler',
  brandGuidePdfUrl: 'Kurumsal kimlik kılavuzu (PDF bağlantısı)',
  brandPaletteImageUrl: 'Renk paleti görseli',
  brandGroupLogos: 'Logolar',
  logoUrl: 'Logo',
  brandColors: 'Kurumsal renkler',
  hex: 'Renk kodu',
  usage: 'Kullanım alanı',
  brandGuidelineRules: 'Kullanım kuralları',
  detail: 'Açıklama',
  agreements: 'Anlaşmalı kurumlar',
  category: 'Kategori',
  discountHighlight: 'Avantaj yazısı',
  tier: 'Sıra düzeyi (1, 2 veya 3)',
  sectionTitle: 'Bölüm başlığı',
  bio: 'Kısa özgeçmiş',
  booksTitle: 'Eserler başlığı',
  books: 'Eserler (her satıra bir eser)',
  highlights: 'Öne çıkanlar (her satıra bir madde)',
  goalsTitle: 'Hedefler başlığı',
  goals: 'Hedefler (her satıra bir madde)',
  docGroups: 'Gerekli belgeler',
  items: 'Maddeler (her satıra bir madde)',
  fileNote: 'Dosya notu',
  examInfoCards: 'Sınav bilgi kartları',
  value: 'Değer',
  applyUrl: 'Başvuru bağlantısı',
  applyLabel: 'Başvuru düğmesi yazısı',
  sections: 'Bölümler',
  heading: 'Bölüm başlığı',
  eventMeta: 'Etkinlik bilgileri',
  date: 'Tarih',
  time: 'Saat',
  venue: 'Yer',
  theme: 'Tema',
  deadline: 'Son başvuru',
  fee: 'Ücret',
  speakersTitle: 'Konuşmacılar başlığı',
  speakers: 'Konuşmacılar (her satıra bir kişi)',
  gallery: 'Fotoğraf galerisi',
  caption: 'Fotoğraf yazısı',
  tag: 'Etiket',
  pastProgramsTitle: 'Geçmiş programlar başlığı',
  pastPrograms: 'Geçmiş programlar',
  badge: 'Rozet yazısı',
  summary: 'Özet',
  details: 'Ayrıntılar (her satıra bir paragraf)',
  metrics: 'Sayısal bilgiler',
  shortDesc: 'Kısa açıklama',
  cardHighlights: 'Kart maddeleri (her satıra bir madde)',
  comparison: 'Karşılaştırma tablosu',
  positiveHeader: 'Olumlu sütun başlığı',
  negativeHeader: 'Olumsuz sütun başlığı',
  rows: 'Satırlar',
  positive: 'Olumlu',
  negative: 'Olumsuz',
  clubStages: 'Kademeler',
  clubs: 'Kulüpler',
  closingQuote: 'Kapanış sözü',
  modelPhase: 'Dönem adı',
  ageRange: 'Yaş / sınıf aralığı',
  isActive: 'Sitede göster',
  excerpt: 'Kısa özet',
  city: 'Şehir',
  district: 'İlçe',
  address: 'Adres',
  phone: 'Telefon',
  email: 'E-posta',
  grades: 'Kademeler (her satıra bir kademe)',
  features: 'Özellikler (her satıra bir özellik)',
  heroTitle: 'Sayfa başlığı',
  heroSubtitle: 'Sayfa alt yazısı',
  heroImage: 'Kapak görseli',
  slogan: 'Slogan',
  announcementBanner: 'Üst duyuru bandı',
  aboutTitle: 'Hakkında başlığı',
  aboutText: 'Hakkında metni',
  principalName: 'Müdür / yönetim adı',
  principalTitle: 'Müdür / yönetim unvanı',
  principalMessage: 'Müdür mesajı',
  bilgiAlUrl: 'Ön kayıt bağlantısı',
  mapUrl: 'Harita bağlantısı',
  whatsappPhone: 'WhatsApp numarası',
  workingHours: 'Çalışma saatleri',
  instagramUrl: 'Instagram bağlantısı',
  galleryImages: 'Galeri fotoğrafları',
  documents: 'Belgeler',
  url: 'Bağlantı',
  pdfUrl: 'PDF bağlantısı',
  pdfTitle: 'PDF düğmesi yazısı',
  department: 'Birim',
  ctaLabel: 'Düğme yazısı',
  ctaHref: 'Düğme bağlantısı',
  highlight: 'Renkli vurgu yazısı',
  primaryCtaLabel: 'Ana düğme yazısı',
  primaryCtaHref: 'Ana düğme bağlantısı',
  secondaryCtaLabel: 'İkinci düğme yazısı',
  secondaryCtaHref: 'İkinci düğme bağlantısı',
  href: 'Bağlantı',
  target: 'Sayı',
  prefix: 'Sayıdan önce (örn. %)',
  suffix: 'Sayıdan sonra (örn. +)',
  badgeText: 'Rozet',
  shortTitle: 'Kısa başlık',
  metricLabel: 'Öne çıkan sayı başlığı',
  metricValue: 'Öne çıkan sayı',
  features2: 'Özellikler',
  stats: 'İstatistikler',
  headerMenuItems: 'Üst menü bağlantıları',
  eyebrow2: 'Üst yazı',
  fallbackImage: 'Yedek görsel',
  intro: 'Giriş',
};

const HIDDEN_KEYS = new Set([
  'id',
  'order',
  'fallbackImage',
  'campusId',
  'primaryCtaType',
  'secondaryCtaType',
  'iconKey',
  'youtubeEmbedUrl',
  'hasBhvForm',
  'useGrouping',
  'textLight',
  'darkBg',
  'rgb',
  'type',
]);

const IMAGE_KEYS = new Set([
  'image',
  'mobileImage',
  'heroImage',
  'logoUrl',
  'brandPaletteImageUrl',
  'headerLogoUrl',
]);

const LONG_KEYS = new Set([
  'description',
  'excerpt',
  'aboutText',
  'principalMessage',
  'summary',
  'bio',
  'bizKimiz',
  'ufkumuz',
  'kulupler',
  'detail',
  'shortDesc',
  'closingQuote',
  'address',
  'fileNote',
  'text',
]);

const DATE_KEYS = new Set(['startDate', 'endDate']);

// Panelde görsel alanlarının altında görünen önerilen boyutlar.
const SIZE_HINTS: Record<string, string> = {
  'heroSlides.image':
    'Önerilen: 1920 x 960 px yatay (2:1). Slayt ekranın tamamını kaplar; ekran oranına göre sağdan ve soldan 200 px kadar kırpılabilir. Önemli yazıları kenarlardan en az 300 px içeride tutun.',
  'heroSlides.mobileImage':
    'Önerilen: 1080 x 1920 px dikey (9:16). Telefonlarda bu görsel gösterilir; boş bırakılırsa bilgisayar görseli kırpılarak kullanılır. Önemli yazıları ortaya yakın tutun.',
  'slides.image':
    'Önerilen: 1920 x 960 px yatay (2:1). Slayt ekranın tamamını kaplar; önemli yazıları ortaya yakın tutun.',
  'slides.mobileImage':
    'Önerilen: 1080 x 1920 px dikey (9:16). Boş bırakılırsa telefonda bilgisayar görseli kırpılarak kullanılır.',
  video:
    'MP4 dosyasını sitenin "videos" klasörüne koyup yalnızca adını yazın (örn. tanitim.mp4) ya da https ile başlayan doğrudan MP4 bağlantısı yapıştırın. Önerilen: 1920 x 1080 px, 10-15 sn, sessiz, 5 MB altı. Video oynarken görsel arkada yedek olarak durur.',
  mobileVideo:
    'Telefonda farklı video isterseniz: 1080 x 1920 px dikey, 10-15 sn, 4 MB altı. Boşsa telefonda da yukarıdaki video oynar.',
  'popups.image': 'Önerilen: 1080 x 1350 px dikey (4:5) veya 1080 x 1080 px kare.',
  'popups.mobileImage': 'Telefonda farklı bir görsel isterseniz: 1080 x 1350 px. Boşsa yukarıdaki görsel kullanılır.',
  members: 'Önerilen: 600 x 600 px kare. Yüz ortada olsun.',
  team: 'Önerilen: 600 x 600 px kare. Yüz ortada olsun.',
  students: 'Önerilen: 600 x 600 px kare.',
  logoUrl: 'Önerilen: şeffaf arka planlı PNG veya SVG, 400 x 400 px.',
  headerLogoUrl: 'Önerilen: şeffaf arka planlı PNG veya SVG, yüksekliği en az 120 px.',
  heroImage: 'Önerilen: 1920 x 1080 px yatay (16:9).',
  image: 'Önerilen: 1200 x 800 px yatay (3:2).',
};

function sizeHint(parentKey: string, k: string): string | undefined {
  return SIZE_HINTS[`${parentKey}.${k}`] ?? (k === 'image' ? SIZE_HINTS[parentKey] : undefined) ?? SIZE_HINTS[k];
}

// Eski kayıtlarda olmayan alanları, belirtilen alanın hemen arkasına ekler.
function withFields(row: Row, after: string, fields: Row): Row {
  if (Object.keys(fields).every((f) => f in row)) return row;
  const out: Row = {};
  for (const [key, val] of Object.entries(row)) {
    out[key] = val;
    if (key === after) for (const [f, v] of Object.entries(fields)) if (!(f in row)) out[f] = v;
  }
  return Object.keys(fields).every((f) => f in out) ? out : { ...fields, ...out };
}

const FIXED_ARRAYS = new Set(['rehberlikTabs', 'clubStages', 'stats', 'headerMenuItems']);

const SELECTS: Record<string, string[]> = {
  'popups.place': ['Ana sayfa', 'Kampüs sayfaları', 'Tüm sayfalar'],
  'agreements.category': ['Kurumsal Firma', 'Sendika & STK', 'Kamu & Üniversite', 'Finans'],
};

const TEMPLATES: Record<string, () => Row> = {
  members: () => ({ name: '', role: '', image: PERSON }),
  students: () => ({ label: '', image: PERSON }),
  campusDelegations: () => ({ campusName: '', students: [] }),
  historyTimeline: () => ({ year: '', title: '', description: '', image: '' }),
  agreements: () => ({ id: uid(), name: '', category: 'Kurumsal Firma', discountHighlight: '', description: '', logoUrl: '' }),
  sections: () => ({ heading: '', paragraphs: [], bullets: [] }),
  cards: () => ({ title: '', description: '' }),
  brandColors: () => ({ name: '', hex: '#DA2128', rgb: '218, 33, 40', usage: '', textLight: true }),
  brandGroupLogos: () => ({ name: '', role: '', logoUrl: '' }),
  brandGuidelineRules: () => ({ title: '', detail: '' }),
  anthemVerses: () => ({ verse: [], chorus: [] }),
  clubs: () => ({ name: '', description: '' }),
  rows: () => ({ positive: '', negative: '' }),
  docGroups: () => ({ category: '', items: [] }),
  examInfoCards: () => ({ label: '', value: '' }),
  metrics: () => ({ label: '', value: '' }),
  documents: () => ({ title: '', url: '' }),
  gallery: () => ({ id: uid(), image: '', caption: '', tag: '' }),
  pastPrograms: () => ({ id: uid(), year: '', badge: '', title: '', theme: '', date: '', venue: '', summary: '', details: [], highlights: [], image: '', gallery: [] }),
  corporateItems: () => ({ id: uid(), title: '', subtitle: '', image: '', content: [], members: [], isActive: true, order: 0 }),
  announcements: () => ({ id: uid(), order: 0, isActive: true, date: '', category: 'Duyuru', title: '', excerpt: '', content: '', image: '' }),
  slides: () => ({ id: uid(), order: 0, isActive: true, onlyImage: false, eyebrow: '', title: '', highlight: '', subtitle: '', image: '', mobileImage: '', video: '', mobileVideo: '', ctaLabel: '', ctaHref: '' }),
  heroSlides: () => ({ id: uid(), order: 0, isActive: true, onlyImage: false, eyebrow: '', title: '', highlight: '', description: '', image: '', mobileImage: '', video: '', mobileVideo: '', primaryCtaLabel: 'Bilgi Al', primaryCtaType: 'external', primaryCtaHref: '', secondaryCtaLabel: '', secondaryCtaType: 'scroll', secondaryCtaHref: '' }),
  popups: () => ({ id: uid(), order: 0, isActive: true, place: 'Ana sayfa', title: '', text: '', image: '', mobileImage: '', buttonLabel: '', buttonHref: '', startDate: '', endDate: '' }),
  team: () => ({ id: uid(), order: 0, isActive: true, name: '', role: '', department: '', bio: '', image: PERSON }),
  campusProjects: () => ({ id: uid(), order: 0, isActive: true, category: 'Eğitim Projesi', title: '', subtitle: '', summary: '', description: '', image: '', highlights: [] }),
  educationMenuItems: () => ({ id: uid(), label: '', subtitle: '', eyebrow: '', image: '', paragraphs: [], isActive: true, order: 0 }),
  scholarships: () => ({ id: uid(), title: '', subtitle: '', eyebrow: '', image: '', paragraphs: [] }),
  projectItems: () => ({ id: uid(), label: '', subtitle: '', eyebrow: '', image: '', sections: [], gallery: [], pastPrograms: [] }),
  communityPrograms: () => ({ id: uid(), title: '', badge: '', shortDesc: '', cardHighlights: [], image: '', eyebrow: '', subtitle: '', sections: [] }),
};

const inputCls =
  'w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm text-[#212529] placeholder:text-[#ADB5BD] focus:outline-none focus:border-[#DA2128] focus:ring-4 focus:ring-[#DA2128]/10 transition';

/* ------------------------------------------------------------------ */
/* Görsel yardımcıları                                                 */
/* ------------------------------------------------------------------ */

function readAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = () => reject(new Error('read'));
    r.readAsDataURL(file);
  });
}

function resizeImage(file: File, large = false): Promise<string> {
  if (file.type === 'image/svg+xml' || file.type === 'image/gif') return readAsDataUrl(file);
  const png = file.type === 'image/png';
  const maxSize = large ? 1920 : png ? 1000 : 1400;
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new window.Image();
    img.onload = () => {
      const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('canvas'));
        return;
      }
      if (!png) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(png ? canvas.toDataURL('image/png') : canvas.toDataURL('image/jpeg', 0.8));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('image'));
    };
    img.src = url;
  });
}

/* ------------------------------------------------------------------ */
/* Küçük bileşenler                                                    */
/* ------------------------------------------------------------------ */

function Label({ text, hint, children }: { text: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-[13px] font-semibold text-[#212529] mb-1.5">{text}</span>
      {children}
      {hint && <span className="block text-xs text-[#868E96] mt-1.5">{hint}</span>}
    </label>
  );
}

function IconBtn({
  label,
  onClick,
  danger,
  children,
}: {
  label: string;
  onClick: () => void;
  danger?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      onClick={onClick}
      className={`p-2 rounded-lg cursor-pointer hover:bg-[#F1F3F5] ${danger ? 'text-[#DA2128]' : 'text-[#495057]'}`}
    >
      {children}
    </button>
  );
}

function Thumb({ src, className = 'w-14 h-12' }: { src?: string; className?: string }) {
  const resolved = normalizeStaticMediaSrc(src);
  return (
    <div className={`${className} rounded-lg bg-[#F1F3F5] overflow-hidden flex items-center justify-center shrink-0`}>
      {resolved ? (
        <img src={resolved} alt="" className="w-full h-full object-cover" />
      ) : (
        <ImageIcon className="w-5 h-5 text-[#ADB5BD]" />
      )}
    </div>
  );
}

function ImageField({
  value,
  onChange,
  onError,
  large,
}: {
  value: string;
  onChange: (v: string) => void;
  onError: (m: string) => void;
  large?: boolean;
}) {
  const ref = useRef<HTMLInputElement>(null);
  const pick = async (file: File) => {
    if (file.type === 'image/gif' && file.size > 3 * 1024 * 1024) {
      onError('Bu GIF 3 MB\'tan büyük. Hareketli içerik için "Video" alanına MP4 eklemeniz daha uygun olur.');
      return;
    }
    try {
      onChange(await resizeImage(file, large));
    } catch {
      onError('Bu dosya görsel olarak açılamadı. JPG veya PNG deneyin.');
    }
  };
  return (
    <div className="flex items-center gap-4">
      <Thumb src={value} className="w-28 h-20" />
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => ref.current?.click()}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#212529] text-white text-xs font-semibold hover:bg-[#DA2128] transition cursor-pointer"
        >
          <Upload className="w-3.5 h-3.5" />
          {value ? 'Görseli değiştir' : 'Görsel seç'}
        </button>
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            className="px-3.5 py-2 rounded-xl border border-[#E5E7EB] text-xs font-semibold text-[#495057] hover:bg-[#F8F9FA] cursor-pointer"
          >
            Kaldır
          </button>
        )}
        <input
          ref={ref}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) void pick(f);
            e.target.value = '';
          }}
        />
      </div>
    </div>
  );
}

function ImageListField({
  value,
  onChange,
  onError,
}: {
  value: string[];
  onChange: (v: string[]) => void;
  onError: (m: string) => void;
}) {
  const ref = useRef<HTMLInputElement>(null);
  const add = async (files: FileList) => {
    try {
      const urls = await Promise.all(Array.from(files).map((f) => resizeImage(f)));
      onChange([...value, ...urls]);
    } catch {
      onError('Bir dosya görsel olarak açılamadı.');
    }
  };
  return (
    <div className="flex flex-wrap gap-3">
      {value.map((src, i) => (
        <div key={i} className="relative group">
          <Thumb src={src} className="w-24 h-20" />
          <button
            type="button"
            aria-label="Kaldır"
            onClick={() => onChange(value.filter((_, idx) => idx !== i))}
            className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#DA2128] text-white flex items-center justify-center shadow cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() => ref.current?.click()}
        className="w-24 h-20 rounded-lg border border-dashed border-[#DA2128] text-[#DA2128] text-xs font-semibold flex flex-col items-center justify-center gap-1 hover:bg-[#FFF5F5] cursor-pointer"
      >
        <Plus className="w-4 h-4" />
        Ekle
      </button>
      <input
        ref={ref}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(e) => {
          if (e.target.files?.length) void add(e.target.files);
          e.target.value = '';
        }}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Genel (şemasız) düzenleyici                                         */
/* ------------------------------------------------------------------ */

function blankLike(v: unknown): unknown {
  if (typeof v === 'string') return '';
  if (typeof v === 'number') return 0;
  if (typeof v === 'boolean') return v;
  if (Array.isArray(v)) return [];
  if (v && typeof v === 'object') {
    return Object.fromEntries(Object.entries(v as Row).map(([k, x]) => [k, k === 'id' ? uid() : blankLike(x)]));
  }
  return v;
}

function itemTitle(item: Row, idx: number): string {
  for (const k of ['title', 'label', 'name', 'heading', 'campusName', 'year', 'category']) {
    if (typeof item[k] === 'string' && item[k]) return item[k] as string;
  }
  if ('verse' in item) return `Kıta ${idx + 1}`;
  return `Kayıt ${idx + 1}`;
}

function itemSub(item: Row): string {
  if (item.isActive === false) return 'Sitede gizli';
  for (const k of ['role', 'subtitle', 'city', 'date', 'badge', 'category']) {
    if (typeof item[k] === 'string' && item[k] && item[k] !== itemTitleFirst(item)) return item[k] as string;
  }
  return '';
}

function itemTitleFirst(item: Row): string {
  for (const k of ['title', 'label', 'name', 'heading']) {
    if (typeof item[k] === 'string' && item[k]) return item[k] as string;
  }
  return '';
}

function itemThumb(item: Row): string | undefined {
  for (const k of ['image', 'logoUrl']) {
    if (typeof item[k] === 'string') return item[k] as string;
  }
  return undefined;
}

function ValueEditor({
  k,
  parentKey,
  value,
  onChange,
  onError,
}: {
  k: string;
  parentKey: string;
  value: unknown;
  onChange: (v: unknown) => void;
  onError: (m: string) => void;
}) {
  if (HIDDEN_KEYS.has(k)) return null;
  const label = LABELS[`${parentKey}.${k}`] ?? LABELS[k] ?? k;

  if (typeof value === 'boolean') {
    return (
      <button
        type="button"
        onClick={() => onChange(!value)}
        className="flex items-center gap-3 cursor-pointer"
        role="switch"
        aria-checked={value}
      >
        <span className={`w-10 h-6 rounded-full p-0.5 transition ${value ? 'bg-[#DA2128]' : 'bg-[#CED4DA]'}`}>
          <span className={`block w-5 h-5 rounded-full bg-white shadow transition ${value ? 'translate-x-4' : ''}`} />
        </span>
        <span className="text-[13px] font-semibold text-[#212529]">{label}</span>
      </button>
    );
  }

  if (typeof value === 'number') {
    return (
      <Label text={label}>
        <input
          type="number"
          className={inputCls}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
        />
      </Label>
    );
  }

  if (typeof value === 'string') {
    const options = SELECTS[`${parentKey}.${k}`];
    if (options) {
      return (
        <Label text={label}>
          <select className={inputCls} value={value} onChange={(e) => onChange(e.target.value)}>
            {options.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </Label>
      );
    }
    if (DATE_KEYS.has(k)) {
      return (
        <Label text={label}>
          <input type="date" className={inputCls} value={value} onChange={(e) => onChange(e.target.value)} />
        </Label>
      );
    }
    if (IMAGE_KEYS.has(k)) {
      return (
        <Label text={label} hint={sizeHint(parentKey, k)}>
          <ImageField
            value={value}
            onChange={onChange}
            onError={onError}
            large={parentKey === 'heroSlides' || parentKey === 'slides'}
          />
        </Label>
      );
    }
    if (LONG_KEYS.has(k) || value.length > 90 || value.includes('\n')) {
      return (
        <Label text={label}>
          <textarea rows={4} className={inputCls} value={value} onChange={(e) => onChange(e.target.value)} />
        </Label>
      );
    }
    return (
      <Label text={label} hint={k === 'video' || k === 'mobileVideo' ? SIZE_HINTS[k] : undefined}>
        <input className={inputCls} value={value} onChange={(e) => onChange(e.target.value)} />
      </Label>
    );
  }

  if (Array.isArray(value)) {
    if (k === 'galleryImages') {
      return (
        <Label text={label}>
          <ImageListField value={value as string[]} onChange={onChange} onError={onError} />
        </Label>
      );
    }
    const objectArray =
      value.some((v) => v && typeof v === 'object') || (value.length === 0 && Boolean(TEMPLATES[k]));
    if (objectArray) {
      return (
        <div>
          <div className="text-[13px] font-semibold text-[#212529] mb-2">{label}</div>
          <ArrayEditor k={k} items={value as Row[]} onChange={onChange} onError={onError} />
        </div>
      );
    }
    return (
      <Label text={label}>
        <textarea
          rows={Math.min(8, Math.max(3, value.length + 1))}
          className={inputCls}
          value={(value as string[]).join('\n')}
          onChange={(e) => onChange(e.target.value.split('\n'))}
        />
      </Label>
    );
  }

  if (value && typeof value === 'object') {
    return (
      <div className="rounded-xl border border-[#E9ECEF] bg-[#F8F9FA] p-4">
        <div className="text-[13px] font-bold text-[#212529] mb-3">{label}</div>
        <ObjectEditor row={value as Row} parentKey={k} onChange={onChange} onError={onError} />
      </div>
    );
  }

  return null;
}

function ObjectEditor({
  row,
  parentKey,
  onChange,
  onError,
}: {
  row: Row;
  parentKey: string;
  onChange: (r: Row) => void;
  onError: (m: string) => void;
}) {
  const entries = Object.entries(row).filter(([k]) => !HIDDEN_KEYS.has(k));
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {entries.map(([k, v]) => {
        const wide =
          typeof v === 'object' ||
          IMAGE_KEYS.has(k) ||
          k === 'galleryImages' ||
          (typeof v === 'string' && (LONG_KEYS.has(k) || v.length > 90 || v.includes('\n')));
        return (
          <div key={k} className={wide ? 'sm:col-span-2' : ''}>
            <ValueEditor
              k={k}
              parentKey={parentKey}
              value={v}
              onChange={(nv) => onChange({ ...row, [k]: nv })}
              onError={onError}
            />
          </div>
        );
      })}
    </div>
  );
}

function ArrayEditor({
  k,
  tpl,
  extra,
  items,
  onChange,
  onError,
  addLabel,
}: {
  k: string;
  tpl?: string;
  extra?: Row;
  items: Row[];
  onChange: (items: Row[]) => void;
  onError: (m: string) => void;
  addLabel?: string;
}) {
  const [open, setOpen] = useState<number | null>(null);
  const fixed = FIXED_ARRAYS.has(k);
  const reindex = (list: Row[]) =>
    list.map((r, i) => (typeof r === 'object' && r && 'order' in r ? { ...r, order: i } : r));

  const move = (i: number, d: number) => {
    const j = i + d;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(reindex(next));
    setOpen(j);
  };

  const create = (): Row => {
    const make = TEMPLATES[tpl ?? k];
    if (make) return { ...make(), ...(extra ?? {}) };
    const first = items[0];
    return first ? { ...(blankLike(first) as Row), ...(extra ?? {}) } : { title: '', description: '' };
  };

  return (
    <div className="space-y-2.5">
      {items.map((row, i) => (
        <div key={`${String(row.id ?? '')}-${i}`} className="rounded-2xl border border-[#E9ECEF] bg-white">
          <div className="flex items-center gap-3 p-2.5">
            <button
              type="button"
              onClick={() => setOpen(open === i ? null : i)}
              className="flex items-center gap-3 flex-1 min-w-0 text-left cursor-pointer"
            >
              {itemThumb(row) !== undefined && <Thumb src={itemThumb(row)} />}
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-[#212529] truncate">{itemTitle(row, i)}</span>
                <span className="block text-xs text-[#868E96] truncate">{itemSub(row)}</span>
              </span>
            </button>
            {!fixed && (
              <div className="flex items-center gap-0.5 shrink-0">
                <IconBtn label="Yukarı taşı" onClick={() => move(i, -1)}>
                  <ChevronUp className="w-4 h-4" />
                </IconBtn>
                <IconBtn label="Aşağı taşı" onClick={() => move(i, 1)}>
                  <ChevronDown className="w-4 h-4" />
                </IconBtn>
                <IconBtn
                  label="Kopyala"
                  onClick={() => {
                    const copy = { ...row, ...('id' in row ? { id: uid() } : {}) };
                    onChange(reindex([...items.slice(0, i + 1), copy, ...items.slice(i + 1)]));
                  }}
                >
                  <Copy className="w-4 h-4" />
                </IconBtn>
                <IconBtn
                  label="Sil"
                  danger
                  onClick={() => {
                    if (window.confirm('Bu kayıt silinsin mi?')) {
                      onChange(reindex(items.filter((_, idx) => idx !== i)));
                      setOpen(null);
                    }
                  }}
                >
                  <Trash2 className="w-4 h-4" />
                </IconBtn>
              </div>
            )}
            <button
              type="button"
              onClick={() => setOpen(open === i ? null : i)}
              className="px-3.5 py-2 rounded-lg bg-[#F1F3F5] text-xs font-semibold text-[#212529] hover:bg-[#E9ECEF] cursor-pointer shrink-0"
            >
              {open === i ? 'Kapat' : 'Düzenle'}
            </button>
          </div>
          {open === i && (
            <div className="border-t border-[#F1F3F5] p-4">
              <ObjectEditor
                row={row}
                parentKey={k}
                onChange={(r) => onChange(items.map((x, idx) => (idx === i ? r : x)))}
                onError={onError}
              />
            </div>
          )}
        </div>
      ))}
      {items.length === 0 && (
        <div className="text-center text-xs text-[#868E96] py-4 rounded-xl border border-dashed border-[#DEE2E6] bg-white">
          Henüz kayıt yok.
        </div>
      )}
      {!fixed && (
        <button
          type="button"
          onClick={() => {
            const next = reindex([...items, create()]);
            onChange(next);
            setOpen(next.length - 1);
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-dashed border-[#DA2128] text-[#DA2128] text-xs font-semibold hover:bg-[#FFF5F5] cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          {addLabel ?? 'Yeni ekle'}
        </button>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Genel ayarlar (düzenli form)                                        */
/* ------------------------------------------------------------------ */

interface FieldSpec {
  key: string;
  label: string;
  long?: boolean;
  hint?: string;
}
interface SettingsGroup {
  title: string;
  desc?: string;
  fields: FieldSpec[];
}

const SETTINGS_GROUPS: SettingsGroup[] = [
  {
    title: 'Okul Bilgileri',
    desc: 'Sitenin genelinde görünen ad ve tanıtım yazıları.',
    fields: [
      { key: 'brandTitle', label: 'Okul adı' },
      { key: 'brandSlogan', label: 'Slogan' },
      { key: 'heroMarqueeText', label: 'Kayan yazı', hint: 'Ana sayfada yatay kayan kısa yazı.' },
      { key: 'footerDescription', label: 'Sayfa altı tanıtım yazısı', long: true },
      { key: 'copyrightText', label: 'Telif yazısı' },
      { key: 'workingHours', label: 'Çalışma saatleri' },
    ],
  },
  {
    title: 'İletişim',
    fields: [
      { key: 'callCenterDisplay', label: 'Telefon', hint: 'Arama bağlantısı otomatik oluşur.' },
      { key: 'contactEmail', label: 'E-posta', hint: 'İş başvuruları da bu adrese gider.' },
      { key: 'headquartersAddress', label: 'Genel merkez adresi', long: true },
      { key: 'headquartersMapUrl', label: 'Harita bağlantısı' },
      { key: 'headquartersMapLocation', label: 'Haritada gösterilecek konum', long: true },
    ],
  },
  {
    title: 'Düğme Bağlantıları',
    desc: 'Sitedeki düğmelerin gideceği internet adresleri.',
    fields: [
      { key: 'bilgiAlUrl', label: 'Ön kayıt / bilgi formu' },
      { key: 'burslulukUrl', label: 'Bursluluk sınavı başvurusu' },
      { key: 'hrApplyUrl', label: 'İş başvurusu' },
      { key: 'digitalUrl', label: 'Dijital platform' },
      { key: 'storeUrl', label: 'Okul mağazası' },
      { key: 'youtubeIntroUrl', label: 'Tanıtım filmi' },
    ],
  },
  {
    title: 'Sosyal Medya',
    fields: [
      { key: 'instagramUrl', label: 'Instagram' },
      { key: 'youtubeUrl', label: 'YouTube' },
      { key: 'linkedinUrl', label: 'LinkedIn' },
      { key: 'facebookUrl', label: 'Facebook' },
    ],
  },
  {
    title: 'Kayıt Çağrı Bandı',
    desc: 'Ana sayfanın altındaki koyu çağrı alanı.',
    fields: [
      { key: 'ctaBannerEyebrow', label: 'Üst küçük yazı' },
      { key: 'ctaBannerTitle', label: 'Başlık' },
      { key: 'ctaBannerDescription', label: 'Açıklama', long: true },
      { key: 'ctaBannerButtonLabel', label: 'Düğme yazısı' },
    ],
  },
  {
    title: 'Üst Çubuk ve Menü Yazıları',
    fields: [
      { key: 'topBarHrLabel', label: 'Kariyer bağlantısı yazısı' },
      { key: 'topBarDijitalLabel', label: 'Dijital platform yazısı' },
      { key: 'topBarStoreLabel', label: 'Mağaza yazısı' },
      { key: 'headerBurslulukLabel', label: 'Bursluluk düğmesi yazısı' },
      { key: 'headerBilgiAlLabel', label: 'Ön kayıt düğmesi yazısı' },
      { key: 'campusesSectionEyebrow', label: 'Kampüsler bölümü küçük yazı' },
      { key: 'campusesSectionTitle', label: 'Kampüsler bölümü başlığı' },
    ],
  },
];

function SimpleField({
  spec,
  value,
  onChange,
}: {
  spec: FieldSpec;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <Label text={spec.label} hint={spec.hint}>
      {spec.long ? (
        <textarea rows={4} className={inputCls} value={value} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input className={inputCls} value={value} onChange={(e) => onChange(e.target.value)} />
      )}
    </Label>
  );
}

function phoneToHref(display: string): string {
  const digits = display.replace(/[^0-9+]/g, '');
  if (!digits) return '';
  if (digits.startsWith('+')) return `tel:${digits}`;
  if (digits.startsWith('0')) return `tel:+90${digits.slice(1)}`;
  return `tel:+90${digits}`;
}

/* ------------------------------------------------------------------ */
/* Yayına hazırla penceresi                                            */
/* ------------------------------------------------------------------ */

function PublishModal({ onClose, onDownload }: { onClose: () => void; onDownload: () => void }) {
  const steps = [
    'Aşağıdaki düğmeyle content.json dosyasını indirin.',
    'Proje klasöründeki public klasörünü açın ve içindeki content.json dosyasının üzerine yapıştırın.',
    'Siteyi yeniden yayınlayın (npm run build ile derleyip dist klasörünü yükleyin).',
  ];
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[#212529]/50" onClick={onClose} />
      <div className="relative bg-white rounded-3xl max-w-md w-full p-7 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Kapat"
          className="absolute top-4 right-4 p-2 rounded-lg hover:bg-[#F1F3F5] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
        <h2 className="text-lg font-extrabold text-[#212529]">Yayına Hazırla</h2>
        <p className="text-sm text-[#868E96] mt-1">Değişikliklerinizin ziyaretçilere görünmesi için 3 adım:</p>
        <ol className="mt-5 space-y-4">
          {steps.map((s, i) => (
            <li key={s} className="flex gap-3 text-sm text-[#495057]">
              <span className="w-6 h-6 rounded-full bg-[#DA2128] text-white text-xs font-bold flex items-center justify-center shrink-0">
                {i + 1}
              </span>
              <span className="pt-0.5">{s}</span>
            </li>
          ))}
        </ol>
        <button
          type="button"
          onClick={onDownload}
          className="mt-6 w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#DA2128] text-white font-semibold text-sm hover:bg-[#B0171D] transition cursor-pointer"
        >
          <Download className="w-4 h-4" />
          content.json dosyasını indir
        </button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Ana panel                                                           */
/* ------------------------------------------------------------------ */

type NavId =
  | 'settings'
  | 'hero'
  | 'popups'
  | 'news'
  | 'campuses'
  | 'stages'
  | 'pillars'
  | 'board'
  | 'adminteam'
  | 'teachers'
  | 'corporate'
  | 'education'
  | 'scholarships'
  | 'projects'
  | 'competitions'
  | 'community'
  | 'campuspages'
  | 'hr';

interface NavMeta {
  id: NavId;
  label: string;
  intro: string;
  icon: LucideIcon;
}

const NAV_GROUPS: { title: string; items: NavMeta[] }[] = [
  {
    title: 'Ana Sayfa',
    items: [
      { id: 'settings', label: 'Genel Ayarlar', intro: 'Okul bilgileri, iletişim, düğme bağlantıları ve menü yazıları.', icon: Settings },
      { id: 'hero', label: 'Ana Sayfa Slaytları', intro: 'Sitenin en üstünde dönen büyük tanıtım alanları.', icon: Sparkles },
      { id: 'popups', label: 'Açılır Pencere (Pop-up)', intro: 'Siteye girişte bir kez açılan duyuru penceresi. Birden fazla açıksa ilk sıradaki gösterilir; tarih vererek otomatik başlatıp bitirebilirsiniz.', icon: Megaphone },
      { id: 'news', label: 'Haberler', intro: 'Ana sayfadaki haber ve duyuru kartları.', icon: Newspaper },
      { id: 'campuses', label: 'Kampüsler', intro: 'Okulunuzun şubeleri ve kampüs bilgileri.', icon: Building2 },
      { id: 'stages', label: 'Eğitim Kademeleri', intro: 'Anaokulundan liseye eğitim kademelerinin tanıtımı.', icon: GraduationCap },
      { id: 'pillars', label: 'Eğitim Yaklaşımı', intro: 'Ana sayfadaki eğitim yaklaşımı sütunları ve sayıları.', icon: Layers },
    ],
  },
  {
    title: 'Kadro',
    items: [
      { id: 'board', label: 'Yönetim Kurulu', intro: 'Yönetim kurulu üyelerinin fotoğrafı, adı ve özgeçmişi. Kurumsal menüsünde görünür.', icon: Landmark },
      { id: 'adminteam', label: 'Yönetim Ekibimiz', intro: 'İdari kadro. Kurumsal menüsünde, Öğretmenlerimiz üstünde görünür.', icon: UserCog },
      { id: 'teachers', label: 'Öğretmenlerimiz', intro: 'Yalnızca kampüs sayfalarında, kayan şeritte görünen öğretmenler: fotoğraf, ad soyad ve branş.', icon: Users },
      { id: 'corporate', label: 'Tüm Kurumsal Sayfalar', intro: 'Hakkımızda, marş, kurumsal kimlik, anlaşmalar ve diğer kurumsal sayfalar (Öğretmenlerimiz yalnızca kampüs sayfalarında görünür).', icon: FolderOpen },
    ],
  },
  {
    title: 'Eğitim ve Programlar',
    items: [
      { id: 'education', label: 'Eğitim Menüsü', intro: 'Eğitim modeli ve rehberlik sayfaları.', icon: BookOpen },
      { id: 'scholarships', label: 'Burslar', intro: 'Bursluluk sınavları ve burs programları.', icon: Award },
      { id: 'projects', label: 'Projeler', intro: 'Okulun proje ve etkinlik sayfaları, geçmiş programlar ve galeriler.', icon: FileText },
      { id: 'competitions', label: 'Ulusal Yarışmalar', intro: 'Düzenlenen yarışmaların sayfaları.', icon: Trophy },
      { id: 'community', label: 'Topluma Fayda', intro: 'Toplum hizmeti programları ve kulüpler.', icon: HeartHandshake },
    ],
  },
  {
    title: 'Diğer',
    items: [
      { id: 'campuspages', label: 'Kampüs Sayfaları', intro: 'Her kampüsün kendi web sayfası: yazılar, duyurular, slaytlar, ekip ve projeler.', icon: Building2 },
      { id: 'hr', label: 'İş Başvuru Listeleri', intro: 'İş başvuru formundaki pozisyon ve branş seçenekleri.', icon: Mail },
    ],
  },
];

const ALL_NAV = NAV_GROUPS.flatMap((g) => g.items);

// Basit liste ekranları (sol listede resim ve başlık görünen, düzenle ile açılan kayıtlar).
const LIST_SCREENS: Partial<Record<NavId, { key: keyof Full; tpl?: string; add: string }>> = {
  hero: { key: 'heroSlides', tpl: 'heroSlides', add: 'Yeni slayt ekle' },
  popups: { key: 'popups', tpl: 'popups', add: 'Yeni pop-up ekle' },
  news: { key: 'newsItems', tpl: 'announcements', add: 'Yeni haber ekle' },
  campuses: { key: 'campuses', add: 'Yeni kampüs ekle' },
  stages: { key: 'educationStages', add: 'Yeni kademe ekle' },
  pillars: { key: 'approachPillars', add: 'Yeni sütun ekle' },
  corporate: { key: 'corporateItems', add: 'Yeni kurumsal sayfa ekle' },
  education: { key: 'educationMenuItems', add: 'Yeni sayfa ekle' },
  scholarships: { key: 'scholarships', add: 'Yeni burs sayfası ekle' },
  projects: { key: 'projects', tpl: 'projectItems', add: 'Yeni proje ekle' },
  competitions: { key: 'competitions', tpl: 'projectItems', add: 'Yeni yarışma ekle' },
};


function initialData(): Full {
  return {
    siteConfig: DEFAULT_SITE_CONFIG,
    heroSlides: DEFAULT_HERO_SLIDES.map((s) =>
      withFields(withFields(s as unknown as Row, 'image', { mobileImage: '', video: '', mobileVideo: '' }), 'id', { onlyImage: false })
    ),
    popups: DEFAULT_POPUPS,
    campuses: DEFAULT_CAMPUSES,
    newsItems: DEFAULT_NEWS_ITEMS,
    educationStages: DEFAULT_EDUCATION_STAGES,
    approachPillars: APPROACH_PILLARS,
    corporateItems: DEFAULT_CORPORATE_ITEMS,
    educationMenuItems: DEFAULT_EDUCATION_MENU_ITEMS,
    scholarships: SCHOLARSHIP_ITEMS,
    projects: PROJECT_ITEMS,
    competitions: NATIONAL_COMPETITION_ITEMS,
    communityIntro: COMMUNITY_PROGRAM_INTRO,
    communityPrograms: COMMUNITY_PROGRAMS,
    hrPositions: HR_POSITIONS,
    hrBranches: HR_BRANCHES,
    campusPages: campusPagesStore,
  } as Full;
}

export default function AdminPanel() {
  const [nav, setNav] = useState<NavId>('settings');
  const [data, setData] = useState<Full>(() => ({ ...initialData() }));
  const [campusId, setCampusId] = useState<string>(DEFAULT_CAMPUSES[0]?.id ?? '');
  const [status, setStatus] = useState<'idle' | 'saved' | 'error'>('idle');
  const [toast, setToast] = useState('');
  const [publishOpen, setPublishOpen] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const initialJson = useRef<string | null>(null);
  if (initialJson.current === null) initialJson.current = JSON.stringify(data);

  const set = <K extends keyof Full>(key: K, value: Full[K]) => setData((prev) => ({ ...prev, [key]: value }));

  const flash = (m: string) => {
    setToast(m);
    window.setTimeout(() => setToast(''), 4000);
  };

  useEffect(() => {
    const t = window.setTimeout(() => {
      // Panel açılınca hiçbir şey değişmediyse taslak oluşturma.
      if (JSON.stringify(data) === initialJson.current) return;
      try {
        saveDraft(data as ContentOverrides);
        setStatus('saved');
      } catch {
        setStatus('error');
      }
    }, 500);
    return () => window.clearTimeout(t);
  }, [data]);

  const download = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'content.json';
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const importFile = async (file: File) => {
    try {
      const incoming = JSON.parse(await file.text()) as ContentOverrides;
      setData((prev) => ({
        ...prev,
        ...Object.fromEntries(Object.entries(incoming).filter(([, v]) => v !== undefined)),
        siteConfig: { ...prev.siteConfig, ...(incoming.siteConfig ?? {}) },
      }));
      flash('Dosya yüklendi.');
    } catch {
      flash('Bu dosya okunamadı. content.json dosyası seçtiğinizden emin olun.');
    }
  };

  const setSiteField = (key: string, value: unknown) => {
    setData((prev) => {
      const next = { ...prev.siteConfig, [key]: value } as SiteConfig;
      if (key === 'callCenterDisplay') next.callCenterHref = phoneToHref(String(value)) || '#';
      if (key === 'contactEmail') next.contactEmailHref = value ? `mailto:${String(value)}` : '#';
      return { ...prev, siteConfig: next };
    });
  };

  const meta = ALL_NAV.find((n) => n.id === nav)!;

  const setMembers = (itemId: string, members: Row[]) =>
    set(
      'corporateItems',
      data.corporateItems.map((c) => (c.id === itemId ? { ...c, members: members as never } : c))
    );

  const renderMembers = (itemId: string, addLabel: string) => {
    const item = data.corporateItems.find((c) => c.id === itemId);
    if (!item) {
      return (
        <div className="rounded-2xl bg-white border border-[#E9ECEF] p-6 text-sm text-[#868E96]">
          Bu sayfa bulunamadı. "Tüm Kurumsal Sayfalar" bölümünden yeni bir sayfa ekleyebilirsiniz.
        </div>
      );
    }
    return (
      <ArrayEditor
        k="members"
        items={(item.members ?? []) as unknown as Row[]}
        onChange={(m) => setMembers(itemId, m)}
        onError={flash}
        addLabel={addLabel}
      />
    );
  };

  const renderCampusPages = () => {
    const campus = data.campuses.find((c) => c.id === campusId) as CmsCampus | undefined;
    if (!campus) return <div className="text-sm text-[#868E96]">Önce bir kampüs ekleyin.</div>;
    const page: CampusPageContent = data.campusPages[campus.id] ?? {};
    const setPage = (patch: Partial<CampusPageContent>) =>
      set('campusPages', { ...data.campusPages, [campus.id]: { ...page, ...patch } });
    const extra = { campusId: campus.id };
    const groups: { title: string; node: React.ReactNode }[] = [
      {
        title: 'Sayfa Yazıları ve Ayarları',
        node: (
          <ObjectEditor
            row={(page.site ?? getDefaultCampusSite(campus, data.siteConfig)) as unknown as Row}
            parentKey="campusSite"
            onChange={(r) => setPage({ site: r as never })}
            onError={flash}
          />
        ),
      },
      {
        title: 'Duyurular',
        node: (
          <ArrayEditor
            k="announcements"
            extra={extra}
            items={(page.announcements ?? getDefaultCampusAnnouncements(campus)) as unknown as Row[]}
            onChange={(v) => setPage({ announcements: v as never })}
            onError={flash}
            addLabel="Yeni duyuru ekle"
          />
        ),
      },
      {
        title: 'Slaytlar',
        node: (
          <ArrayEditor
            k="slides"
            extra={extra}
            items={((page.slides ?? []) as unknown as Row[]).map((s) => withFields(withFields(s, 'image', { mobileImage: '', video: '', mobileVideo: '' }), 'isActive', { onlyImage: false }))}
            onChange={(v) => setPage({ slides: v as never })}
            onError={flash}
            addLabel="Yeni slayt ekle"
          />
        ),
      },
      {
        title: 'Kampüs Yönetim Ekibi',
        node: (
          <ArrayEditor
            k="team"
            extra={extra}
            items={(page.team ?? []) as unknown as Row[]}
            onChange={(v) => setPage({ team: v as never })}
            onError={flash}
            addLabel="Yeni kişi ekle"
          />
        ),
      },
      {
        title: 'Projeler ve Çalışmalar',
        node: (
          <ArrayEditor
            k="projects"
            tpl="campusProjects"
            extra={extra}
            items={(page.projects ?? []) as unknown as Row[]}
            onChange={(v) => setPage({ projects: v as never })}
            onError={flash}
            addLabel="Yeni proje ekle"
          />
        ),
      },
      {
        title: 'Kampüse Özel Kurumsal Sayfalar',
        node: (
          <ArrayEditor
            k="corporateItems"
            extra={extra}
            items={(page.corporateItems ?? []) as unknown as Row[]}
            onChange={(v) => setPage({ corporateItems: v as never })}
            onError={flash}
            addLabel="Yeni sayfa ekle"
          />
        ),
      },
    ];
    return (
      <div className="space-y-5">
        <Label text="Düzenlenecek kampüs">
          <select className={inputCls} value={campus.id} onChange={(e) => setCampusId(e.target.value)}>
            {data.campuses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </Label>
        {groups.map((g) => (
          <section key={g.title} className="bg-white rounded-2xl border border-[#E9ECEF] p-5">
            <h2 className="font-bold mb-4">{g.title}</h2>
            {g.node}
          </section>
        ))}
        <p className="text-xs text-[#868E96]">
          Genel merkez yönetim kurulu, yönetim ekibi ve öğretmenler tüm kampüslerde ortaktır. Bunları soldaki
          "Kadro" bölümünden düzenleyin.
        </p>
      </div>
    );
  };

  const renderScreen = () => {
    if (nav === 'settings') {
      return (
        <div className="space-y-6">
          {SETTINGS_GROUPS.map((g) => (
            <section key={g.title} className="bg-white rounded-2xl border border-[#E9ECEF] p-6">
              <h2 className="font-bold">{g.title}</h2>
              {g.desc && <p className="text-xs text-[#868E96] mt-1">{g.desc}</p>}
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {g.fields.map((f) => (
                  <div key={f.key} className={f.long ? 'sm:col-span-2' : ''}>
                    <SimpleField
                      spec={f}
                      value={String((data.siteConfig as unknown as Row)[f.key] ?? '')}
                      onChange={(v) => setSiteField(f.key, v)}
                    />
                  </div>
                ))}
              </div>
            </section>
          ))}
          <section className="bg-white rounded-2xl border border-[#E9ECEF] p-6">
            <h2 className="font-bold mb-4">Ana Sayfa İstatistikleri</h2>
            <ArrayEditor
              k="stats"
              items={data.siteConfig.stats as unknown as Row[]}
              onChange={(v) => setSiteField('stats', v)}
              onError={flash}
            />
          </section>
          <section className="bg-white rounded-2xl border border-[#E9ECEF] p-6">
            <h2 className="font-bold mb-4">Üst Menü Yazıları</h2>
            <ArrayEditor
              k="headerMenuItems"
              items={(data.siteConfig.headerMenuItems ?? []) as unknown as Row[]}
              onChange={(v) => setSiteField('headerMenuItems', v)}
              onError={flash}
            />
          </section>
        </div>
      );
    }
    if (nav === 'board') return renderMembers('yonetim-kurulu', 'Yeni üye ekle');
    if (nav === 'adminteam') return renderMembers('yonetim-kadrosu', 'Yeni kişi ekle');
    if (nav === 'teachers') return renderMembers('ogretmenlerimiz', 'Yeni öğretmen ekle');
    if (nav === 'campuspages') return renderCampusPages();
    if (nav === 'community') {
      return (
        <div className="space-y-6">
          <section className="bg-white rounded-2xl border border-[#E9ECEF] p-6">
            <h2 className="font-bold mb-4">Bölüm Girişi</h2>
            <ObjectEditor
              row={data.communityIntro as unknown as Row}
              parentKey="communityIntro"
              onChange={(r) => set('communityIntro', r as never)}
              onError={flash}
            />
          </section>
          <ArrayEditor
            k="communityPrograms"
            items={data.communityPrograms as unknown as Row[]}
            onChange={(v) => set('communityPrograms', v as never)}
            onError={flash}
            addLabel="Yeni program ekle"
          />
        </div>
      );
    }
    if (nav === 'hr') {
      return (
        <div className="grid gap-6 sm:grid-cols-2">
          <Label text="Pozisyonlar" hint="Her satıra bir seçenek yazın.">
            <textarea
              rows={8}
              className={inputCls}
              value={data.hrPositions.join('\n')}
              onChange={(e) => set('hrPositions', e.target.value.split('\n'))}
            />
          </Label>
          <Label text="Branşlar" hint="Her satıra bir seçenek yazın.">
            <textarea
              rows={8}
              className={inputCls}
              value={data.hrBranches.join('\n')}
              onChange={(e) => set('hrBranches', e.target.value.split('\n'))}
            />
          </Label>
        </div>
      );
    }
    const screen = LIST_SCREENS[nav];
    if (screen) {
      return (
        <ArrayEditor
          k={screen.key}
          tpl={screen.tpl}
          items={data[screen.key] as unknown as Row[]}
          onChange={(v) => set(screen.key, v as never)}
          onError={flash}
          addLabel={screen.add}
        />
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#212529]">
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-[#E9ECEF]">
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-[#DA2128] flex items-center justify-center shrink-0">
              <Settings className="w-4 h-4 text-white" />
            </div>
            <div className="font-extrabold truncate">Yönetim Paneli</div>
            <span
              className={`hidden md:inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${
                status === 'error' ? 'bg-[#FFF5F5] text-[#DA2128]' : 'bg-[#F1F3F5] text-[#495057]'
              }`}
            >
              {status === 'saved' && <Check className="w-3 h-3 text-[#2F9E44]" />}
              {status === 'saved'
                ? 'Otomatik kaydedildi'
                : status === 'error'
                  ? 'Kaydedilemedi: görseller çok büyük'
                  : 'Değişiklikler otomatik kaydedilir'}
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="./"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[#E5E7EB] text-sm font-semibold hover:bg-[#F8F9FA]"
            >
              <Eye className="w-4 h-4" />
              Siteyi Önizle
            </a>
            <button
              type="button"
              onClick={() => setPublishOpen(true)}
              className="px-4 py-2 rounded-xl bg-[#DA2128] text-white text-sm font-semibold hover:bg-[#B0171D] transition cursor-pointer"
            >
              Yayına Hazırla
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-5 py-8 md:flex md:gap-8">
        <nav className="md:w-60 shrink-0 md:sticky md:top-24 md:self-start md:max-h-[calc(100vh-7rem)] md:overflow-y-auto pb-3 md:pb-0">
          <div className="flex md:block gap-1 overflow-x-auto md:overflow-visible">
            {NAV_GROUPS.map((g) => (
              <div key={g.title} className="flex md:block gap-1 md:mb-5">
                <div className="hidden md:block px-3.5 mb-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#ADB5BD]">
                  {g.title}
                </div>
                {g.items.map((n) => {
                  const Icon = n.icon;
                  const active = nav === n.id;
                  return (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => setNav(n.id)}
                      className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap text-left cursor-pointer transition ${
                        active
                          ? 'bg-white text-[#DA2128] shadow-sm border border-[#E9ECEF]'
                          : 'text-[#495057] hover:bg-white/70'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      {n.label}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
          <div className="hidden md:block pt-4 border-t border-[#E9ECEF] space-y-1">
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="w-full text-left px-3.5 py-2 text-xs font-semibold text-[#868E96] hover:text-[#212529] cursor-pointer"
            >
              Kayıtlı dosyayı yükle
            </button>
            <button
              type="button"
              onClick={() => {
                if (window.confirm('Yaptığınız tüm değişiklikler silinip ilk haline dönülsün mü?')) {
                  clearDraft();
                  window.location.reload();
                }
              }}
              className="w-full text-left px-3.5 py-2 text-xs font-semibold text-[#868E96] hover:text-[#DA2128] cursor-pointer"
            >
              İlk haline döndür
            </button>
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void importFile(f);
              e.target.value = '';
            }}
          />
        </nav>

        <main className="flex-1 min-w-0 space-y-6">
          <div>
            <h1 className="text-2xl font-extrabold">{meta.label}</h1>
            <p className="text-sm text-[#868E96] mt-1">{meta.intro}</p>
          </div>
          {renderScreen()}
        </main>
      </div>

      {publishOpen && (
        <PublishModal
          onClose={() => setPublishOpen(false)}
          onDownload={() => {
            download();
            flash('content.json indirildi.');
          }}
        />
      )}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] px-5 py-3 rounded-xl bg-[#212529] text-white text-sm font-semibold shadow-xl">
          {toast}
        </div>
      )}
    </div>
  );
}
