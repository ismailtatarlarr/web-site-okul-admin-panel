import type { Campus, EducationStage, HeroSlide, NewsItem, StatCounterItem } from '../data/schoolData';
import type { CorporateItem, EducationMenuItem } from '../data/corporateAndEducation';

export interface SiteDocumentItem {
  title: string;
  url: string;
}

export type HeaderMenuItemType =
  | 'corporate_dropdown'
  | 'education_dropdown'
  | 'scholarships_dropdown'
  | 'projects_dropdown'
  | 'competitions_dropdown'
  | 'gundem_dropdown'
  | 'scroll'
  | 'external'
  | 'modal_hr';

export interface HeaderMenuItem {
  id: string;
  label: string;
  type: HeaderMenuItemType;
  href: string;
  isActive: boolean;
  order: number;
}

export interface SiteConfig {
  bilgiAlUrl: string;
  burslulukUrl: string;
  hrApplyUrl: string;
  digitalUrl: string;
  storeUrl: string;
  callCenterDisplay: string;
  callCenterHref: string;
  contactEmail: string;
  contactEmailHref: string;
  headquartersAddress: string;
  headquartersMapUrl: string;
  headquartersMapLocation?: string;
  youtubeIntroUrl: string;
  instagramUrl: string;
  youtubeUrl: string;
  linkedinUrl: string;
  facebookUrl: string;
  brandTitle: string;
  brandSlogan: string;
  showHeroMarquee: boolean;
  heroMarqueeText: string;
  footerDescription: string;
  workingHours: string;
  copyrightText: string;
  ctaBannerEyebrow: string;
  ctaBannerTitle: string;
  ctaBannerDescription: string;
  ctaBannerButtonLabel: string;
  stats: StatCounterItem[];
  documents?: SiteDocumentItem[];
  headerLogoUrl?: string;
  topBarShowHr?: boolean;
  topBarHrLabel?: string;
  topBarShowDijital?: boolean;
  topBarDijitalLabel?: string;
  topBarShowStore?: boolean;
  topBarStoreLabel?: string;
  headerShowBursluluk?: boolean;
  headerBurslulukLabel?: string;
  headerShowBilgiAl?: boolean;
  headerBilgiAlLabel?: string;
  headerMenuItems?: HeaderMenuItem[];
  campusesSectionEyebrow?: string;
  campusesSectionTitle?: string;
  campusesSectionDescription?: string;
}

export interface CmsCorporateItem extends CorporateItem {
  order: number;
  isActive: boolean;
}

export interface CmsEducationMenuItem extends EducationMenuItem {
  order: number;
  isActive: boolean;
}

export interface CmsHeroSlide extends HeroSlide {
  order: number;
  isActive: boolean;
}

export interface SitePopupItem {
  id: string;
  order: number;
  isActive: boolean;
  place: string;
  title: string;
  text: string;
  image: string;
  mobileImage: string;
  buttonLabel: string;
  buttonHref: string;
  startDate: string;
  endDate: string;
}

export interface CmsCampus extends Campus {
  order: number;
  isActive: boolean;
  email?: string;
}

export interface CampusSiteConfig {
  campusId: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  slogan: string;
  announcementBanner: string;
  aboutTitle: string;
  aboutText: string;
  principalName: string;
  principalTitle: string;
  principalMessage: string;
  bilgiAlUrl: string;
  mapUrl: string;
  whatsappPhone: string;
  workingHours: string;
  instagramUrl: string;
  galleryImages: string[];
  documents?: SiteDocumentItem[];
}

export interface CampusAnnouncement {
  id: string;
  campusId: string;
  order: number;
  isActive: boolean;
  date: string;
  category: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  pdfUrl?: string;
  pdfTitle?: string;
}

export interface CampusSlide {
  id: string;
  campusId: string;
  order: number;
  isActive: boolean;
  eyebrow: string;
  title: string;
  highlight: string;
  subtitle: string;
  image: string;
  mobileImage?: string;
  video?: string;
  mobileVideo?: string;
  onlyImage?: boolean;
  ctaLabel: string;
  ctaHref: string;
}

export interface CampusCorporateItem {
  id: string;
  campusId: string;
  order: number;
  isActive: boolean;
  title: string;
  subtitle: string;
  content: string[];
  image?: string;
  pdfUrl?: string;
  pdfTitle?: string;
}

export interface CampusTeamMember {
  id: string;
  campusId: string;
  order: number;
  isActive: boolean;
  name: string;
  role: string;
  department?: string;
  bio?: string;
  image: string;
}

export interface CampusProject {
  id: string;
  campusId: string;
  order: number;
  isActive: boolean;
  category: string;
  title: string;
  subtitle: string;
  summary: string;
  description: string;
  image: string;
  highlights: string[];
  pdfUrl?: string;
  pdfTitle?: string;
}

export interface CmsNewsItem extends NewsItem {
  order: number;
  isActive: boolean;
}

export interface CmsEducationStage extends EducationStage {
  order: number;
}

export interface MediaAssetOption {
  label: string;
  url: string;
  category: string;
}

export function sanitizeHref(url: string | undefined | null, fallback = '#'): string {
  const raw = (url || '').trim();
  if (!raw) return fallback;
  if (
    raw.startsWith('https://') ||
    raw.startsWith('http://') ||
    raw.startsWith('mailto:') ||
    raw.startsWith('tel:') ||
    raw.startsWith('#') ||
    raw.startsWith('/')
  ) {
    return raw;
  }
  return fallback;
}

export function sanitizeMediaUrl(
  url: string | undefined | null,
  fallback = '/src/assets/images/gorsel-1.svg'
): string {
  const raw = (url || '').trim();
  if (!raw) return fallback;
  if (
    raw.startsWith('https://') ||
    raw.startsWith('http://') ||
    raw.startsWith('/') ||
    raw.startsWith('./')
  ) {
    return raw;
  }
  return fallback;
}

export function sanitizeOptionalMediaUrl(url: string | undefined | null): string {
  const raw = (url || '').trim();
  if (!raw) return '';
  if (
    raw.startsWith('https://') ||
    raw.startsWith('http://') ||
    raw.startsWith('/') ||
    raw.startsWith('./')
  ) {
    return raw;
  }
  return '';
}

export function slugifyDocId(input: string, prefix = 'item'): string {
  const cleaned = input
    .toLowerCase()
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  const suffix = Math.random().toString(36).slice(2, 7);
  return `${cleaned || prefix}-${suffix}`;
}
