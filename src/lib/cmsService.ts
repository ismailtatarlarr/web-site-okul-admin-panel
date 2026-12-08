import {
  BILGI_AL_URL,
  BURSLULUK_URL,
  CALL_CENTER_DISPLAY,
  CALL_CENTER_HREF,
  CAMPUSES,
  CONTACT_EMAIL,
  CONTACT_EMAIL_HREF,
  EDUCATION_STAGES,
  HERO_SLIDES,
  HR_APPLY_URL,
  NEWS_ITEMS,
  OKUL_DIJITAL_URL,
  OKUL_STORE_URL,
  STAT_COUNTERS,
} from '../data/schoolData';
import { CORPORATE_ITEMS, EDUCATION_MENU_ITEMS } from '../data/corporateAndEducation';
import type { CampusPageContent } from './contentStore';
import type {
  CampusAnnouncement,
  CampusCorporateItem,
  CampusProject,
  CampusSiteConfig,
  CampusSlide,
  CampusTeamMember,
  CmsCampus,
  CmsCorporateItem,
  CmsEducationMenuItem,
  CmsEducationStage,
  CmsHeroSlide,
  SitePopupItem,
  CmsNewsItem,
  HeaderMenuItem,
  MediaAssetOption,
  SiteConfig,
} from '../types/cms';

const IMG_1 = '/src/assets/images/gorsel-1.svg';
const IMG_2 = '/src/assets/images/gorsel-2.svg';
const IMG_3 = '/src/assets/images/gorsel-3.svg';

export const DEFAULT_HEADER_MENU_ITEMS: HeaderMenuItem[] = [
  { id: 'kurumsal', label: 'Kurumsal', type: 'corporate_dropdown', href: '', isActive: true, order: 0 },
  { id: 'egitim', label: 'Eğitim', type: 'education_dropdown', href: '', isActive: true, order: 1 },
  { id: 'kampusler', label: 'Kampüsler', type: 'scroll', href: '#kampusler', isActive: true, order: 2 },
  { id: 'burslar', label: 'Burslar', type: 'scholarships_dropdown', href: '', isActive: true, order: 3 },
  { id: 'projeler', label: 'Projeler', type: 'projects_dropdown', href: '', isActive: true, order: 4 },
  { id: 'yarismalar', label: 'Ulusal Yarışmalar', type: 'competitions_dropdown', href: '', isActive: true, order: 5 },
  { id: 'gundem', label: 'Gündem', type: 'gundem_dropdown', href: '', isActive: true, order: 6 },
  { id: 'iletisim', label: 'İletişim', type: 'scroll', href: '#iletisim', isActive: true, order: 7 },
];

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  bilgiAlUrl: BILGI_AL_URL,
  burslulukUrl: BURSLULUK_URL,
  hrApplyUrl: HR_APPLY_URL,
  digitalUrl: OKUL_DIJITAL_URL,
  storeUrl: OKUL_STORE_URL,
  callCenterDisplay: CALL_CENTER_DISPLAY,
  callCenterHref: CALL_CENTER_HREF,
  contactEmail: CONTACT_EMAIL,
  contactEmailHref: CONTACT_EMAIL_HREF,
  headquartersAddress: 'Mahalle, Cadde, No - İlçe / Şehir',
  headquartersMapUrl: '#',
  headquartersMapLocation: 'Kızılay, Ankara',
  youtubeIntroUrl: '#',
  instagramUrl: '#',
  youtubeUrl: '#',
  linkedinUrl: '#',
  facebookUrl: '#',
  brandTitle: 'OKUL ADI',
  brandSlogan: 'Gerçek Bir Okul',
  showHeroMarquee: true,
  heroMarqueeText: 'Gerçek Bir Okul',
  footerDescription:
    'Bütüncül eğitim modeliyle akademik mükemmeliyeti, değerleri ve çağın teknolojik yetkinliklerini bir araya getiren köklü eğitim kurumu.',
  workingHours: 'Hafta içi & Cumartesi: 08:30 - 18:00',
  copyrightText: '© 2026 Okul Adı. Tüm hakları saklıdır.',
  ctaBannerEyebrow: 'Kişisel Kampüs Turu & Kayıt Danışmanlığı',
  ctaBannerTitle: 'Okul Ayrıcalığını Kampüslerimizde Yerinde Deneyimleyin',
  ctaBannerDescription:
    'Eğitim koordinatörlerimizle tanışmak, kampüslerimizi gezmek ve çocuğunuz için en uygun sınıf ve burs olanaklarını öğrenmek için bilgi formumuzu doldurabilirsiniz.',
  ctaBannerButtonLabel: 'Ön Kayıt Bilgi Formuna Git',
  stats: STAT_COUNTERS,
  documents: [],
  headerLogoUrl: '',
  topBarShowHr: true,
  topBarHrLabel: 'İK / Kariyer',
  topBarShowDijital: true,
  topBarDijitalLabel: 'Dijital Platform',
  topBarShowStore: true,
  topBarStoreLabel: 'Okul Mağazası',
  headerShowBursluluk: true,
  headerBurslulukLabel: 'Bursluluk Sınavı',
  headerShowBilgiAl: true,
  headerBilgiAlLabel: 'Ön Kayıt / Bilgi Al',
  headerMenuItems: DEFAULT_HEADER_MENU_ITEMS,
  campusesSectionEyebrow: 'Size En Yakın Okul',
  campusesSectionTitle: 'Kampüslerimiz',
  campusesSectionDescription: '',
};

export const DEFAULT_POPUPS: SitePopupItem[] = [
  {
    id: 'popup-ornek',
    order: 0,
    isActive: false,
    place: 'Ana sayfa',
    title: 'Kayıtlarımız Başladı',
    text: 'Yeni eğitim öğretim yılı ön kayıtları için bize ulaşın.',
    image: '/src/assets/images/gorsel-2.svg',
    mobileImage: '',
    buttonLabel: 'Ön Kayıt / Bilgi Al',
    buttonHref: '#',
    startDate: '',
    endDate: '',
  },
];

export const DEFAULT_HERO_SLIDES: CmsHeroSlide[] = HERO_SLIDES.map((s, idx) => ({
  ...s,
  primaryCtaHref: s.primaryCtaHref || '',
  secondaryCtaHref: s.secondaryCtaHref || '',
  order: idx,
  isActive: true,
}));

export const DEFAULT_CAMPUSES: CmsCampus[] = CAMPUSES.map((c, idx) => ({
  ...c,
  mapLocation: c.mapLocation || '',
  email: c.email || CONTACT_EMAIL,
  order: idx,
  isActive: true,
}));

export const DEFAULT_NEWS_ITEMS: CmsNewsItem[] = NEWS_ITEMS.map((n, idx) => ({
  ...n,
  order: idx,
  isActive: true,
}));

export const DEFAULT_EDUCATION_STAGES: CmsEducationStage[] = EDUCATION_STAGES.map((e, idx) => ({
  ...e,
  order: idx,
}));

export const DEFAULT_CORPORATE_ITEMS: CmsCorporateItem[] = CORPORATE_ITEMS.map((item, idx) => ({
  ...item,
  order: idx,
  isActive: true,
}));

export const DEFAULT_EDUCATION_MENU_ITEMS: CmsEducationMenuItem[] = EDUCATION_MENU_ITEMS.map(
  (item, idx) => ({
    ...item,
    order: idx,
    isActive: true,
  })
);

export const MEDIA_LIBRARY: MediaAssetOption[] = [
  { label: 'Görsel 1', url: IMG_1, category: 'Kampüs' },
  { label: 'Görsel 2', url: IMG_2, category: 'Kampüs' },
  { label: 'Görsel 3', url: IMG_3, category: 'Kampüs' },
];

export function getDefaultCampusSite(
  campus: CmsCampus,
  globalConfig: SiteConfig = DEFAULT_SITE_CONFIG
): CampusSiteConfig {
  const mapQuery = encodeURIComponent(`${campus.name} ${campus.address}`);
  return {
    campusId: campus.id,
    heroTitle: `Okul Adı ${campus.name}`,
    heroSubtitle: `${campus.city} / ${campus.district} yerleşkemizde ${campus.grades.join(', ')} kademelerinde bütüncül eğitim modeliyle nitelikli eğitim.`,
    heroImage: campus.image || MEDIA_LIBRARY[0].url,
    slogan: globalConfig.brandSlogan || 'Gerçek Bir Okul',
    announcementBanner: `2026 - 2027 Eğitim Öğretim Yılı ${campus.name} Ön Kayıt ve Bursluluk Görüşmeleri Devam Ediyor.`,
    aboutTitle: `${campus.name} Eğitim Atmosferi`,
    aboutText: `${campus.name}, okulumuzun bütüncül eğitim modelini ${campus.city} bölgesine taşıyan modern bir eğitim yerleşkesidir. Öğrencilerimizin akademik mükemmelliğin yanında değerler eğitimi, yabancı dil edinimi ve teknoloji üretimiyle donanmasını sağlıyoruz.`,
    principalName: `${campus.name} Yönetimi`,
    principalTitle: 'Kampüs Eğitim Koordinatörlüğü',
    principalMessage: `Değerli Velilerimiz ve Sevgili Öğrencilerimiz; ${campus.name} ailesi olarak her çocuğumuzun biricik potansiyelini keşfetmeye, akademik başarıyı ahlaki olgunluk ve mutlu okul iklimiyle buluşturmaya devam ediyoruz. Kampüsümüzü ziyaret ederek eğitim ortamımızı yakından inceleyebilirsiniz.`,
    bilgiAlUrl: globalConfig.bilgiAlUrl || BILGI_AL_URL,
    mapUrl: `https://maps.google.com/?q=${mapQuery}`,
    whatsappPhone: '',
    workingHours: globalConfig.workingHours || 'Hafta içi & Cumartesi: 08:30 - 18:00',
    instagramUrl: globalConfig.instagramUrl || '#',
    galleryImages: [campus.image || MEDIA_LIBRARY[0].url, IMG_2, IMG_3, IMG_1],
    documents: [],
  };
}

export function getDefaultCampusAnnouncements(campus: CmsCampus): CampusAnnouncement[] {
  return [
    {
      id: `${campus.id}-kayit`,
      campusId: campus.id,
      order: 0,
      isActive: true,
      date: '2026 - 2027 Dönemi',
      category: 'Kayıt & Tanıtım',
      title: `${campus.name} Erken Kayıt ve Tanışma Görüşmeleri Başladı`,
      excerpt: `${campus.grades.join(', ')} kademelerimiz için birebir kampüs turu ve eğitim danışmanlığı randevuları açıldı.`,
      content: `${campus.name} yerleşkemizde yeni dönem kayıt görüşmeleri devam etmektedir. Eğitim koordinatörlerimizle tanışmak, derslik ve atölyelerimizi gezmek için ön kayıt formunu doldurabilir veya ${campus.phone} numaralı hattımızdan randevu alabilirsiniz.`,
      image: campus.image || MEDIA_LIBRARY[0].url,
    },
    {
      id: `${campus.id}-bursluluk`,
      campusId: campus.id,
      order: 1,
      isActive: true,
      date: 'Güncel Duyuru',
      category: 'Bursluluk Sınavı',
      title: `Bursluluk Sınavı ${campus.name} Başvuruları`,
      excerpt: 'Farklı sınıf düzeylerindeki öğrenciler eğitim bursu için kampüsümüzde sınava katılabilir.',
      content: `Bursluluk Sınavı için ${campus.name} kontenjanlarımız açılmıştır. Sınav başvurunuzu çevrim içi olarak tamamlayarak ${campus.district} yerleşkemizde sınav oturumuna katılabilirsiniz.`,
      image: MEDIA_LIBRARY[1].url,
    },
  ];
}

export interface CmsSubscriptionCallbacks {
  onSiteConfig: (config: SiteConfig) => void;
  onHeroSlides: (slides: CmsHeroSlide[]) => void;
  onCampuses: (campuses: CmsCampus[]) => void;
  onNewsItems: (news: CmsNewsItem[]) => void;
  onEducationStages: (stages: CmsEducationStage[]) => void;
  onCorporateItems?: (items: CmsCorporateItem[]) => void;
  onEducationMenuItems?: (items: CmsEducationMenuItem[]) => void;
}

export function subscribeCmsData(
  callbacks: CmsSubscriptionCallbacks,
  options?: { mode?: 'full' | 'campus' | 'none' }
): () => void {
  if (options?.mode === 'none') return () => {};
  callbacks.onSiteConfig(DEFAULT_SITE_CONFIG);
  callbacks.onHeroSlides(DEFAULT_HERO_SLIDES);
  callbacks.onCampuses(DEFAULT_CAMPUSES);
  callbacks.onNewsItems(DEFAULT_NEWS_ITEMS);
  callbacks.onEducationStages(DEFAULT_EDUCATION_STAGES);
  callbacks.onCorporateItems?.(DEFAULT_CORPORATE_ITEMS);
  callbacks.onEducationMenuItems?.(DEFAULT_EDUCATION_MENU_ITEMS);

  return () => {};
}

// Yonetim panelinde kampus bazinda yapilan degisiklikler burada tutulur.
export const campusPagesStore: Record<string, CampusPageContent> = {};

export function subscribeCampusSite(
  campus: CmsCampus,
  globalConfig: SiteConfig,
  callback: (site: CampusSiteConfig) => void
): () => void {
  callback(campusPagesStore[campus.id]?.site ?? getDefaultCampusSite(campus, globalConfig));
  return () => {};
}

export function subscribeCampusAnnouncements(
  campus: CmsCampus,
  callback: (items: CampusAnnouncement[], fromDb: boolean) => void
): () => void {
  const own = campusPagesStore[campus.id]?.announcements;
  callback(own ?? getDefaultCampusAnnouncements(campus), Boolean(own));
  return () => {};
}

export function subscribeCampusSlides(
  campus: CmsCampus,
  callback: (slides: CampusSlide[], fromDb: boolean) => void
): () => void {
  const own = campusPagesStore[campus.id]?.slides;
  callback(own ?? [], Boolean(own));
  return () => {};
}

export function subscribeCampusCorporateItems(
  campus: CmsCampus,
  callback: (items: CampusCorporateItem[]) => void
): () => void {
  callback(campusPagesStore[campus.id]?.corporateItems ?? []);
  return () => {};
}

export function subscribeCampusTeamMembers(
  campus: CmsCampus,
  callback: (members: CampusTeamMember[]) => void
): () => void {
  callback(campusPagesStore[campus.id]?.team ?? []);
  return () => {};
}

export function subscribeCampusProjects(
  campus: CmsCampus,
  callback: (projects: CampusProject[]) => void
): () => void {
  callback(campusPagesStore[campus.id]?.projects ?? []);
  return () => {};
}
