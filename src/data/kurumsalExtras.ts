export interface BrandColorSwatch {
  name: string;
  hex: string;
  rgb: string;
  usage: string;
  textLight: boolean;
}

export interface BrandMarkItem {
  name: string;
  role: string;
  logoUrl: string;
  darkBg?: boolean;
}

export interface CorporateAgreementItem {
  id: string;
  name: string;
  category: 'Kurumsal Firma' | 'Sendika & STK' | 'Kamu & Üniversite' | 'Finans';
  discountHighlight: string;
  description: string;
  logoUrl: string;
}

export const BRAND_GUIDE_PDF_URL = '#';

export const BRAND_PALETTE_IMAGE_URL = '/src/assets/images/gorsel-1.svg';

export const BRAND_COLORS: BrandColorSwatch[] = [
  {
    name: 'Ana Kırmızı',
    hex: '#DA2128',
    rgb: '218, 33, 40',
    usage: 'Vurgu, düğme ve başlık detayları',
    textLight: true,
  },
  {
    name: 'Koyu Gri',
    hex: '#212529',
    rgb: '33, 37, 41',
    usage: 'Metin ve koyu zeminler',
    textLight: true,
  },
  {
    name: 'Orta Gri',
    hex: '#495057',
    rgb: '73, 80, 87',
    usage: 'İkincil metin ve çizgiler',
    textLight: true,
  },
  {
    name: 'Açık Gri',
    hex: '#F8F9FA',
    rgb: '248, 249, 250',
    usage: 'Açık zemin ve kartlar',
    textLight: false,
  },
];

export const BRAND_GROUP_LOGOS: BrandMarkItem[] = [
  {
    name: 'Okul Logosu',
    role: 'Ana kurumsal işaret',
    logoUrl: '/src/assets/images/gorsel-2.svg',
  },
  {
    name: 'Okul Logosu (Koyu Zemin)',
    role: 'Koyu zeminlerde kullanım',
    logoUrl: '/src/assets/images/gorsel-1.svg',
    darkBg: true,
  },
];

export const BRAND_GUIDELINE_RULES: { title: string; detail: string }[] = [
  {
    title: 'Koruma Alanı',
    detail: 'Logonun çevresinde, logo yüksekliğinin en az yarısı kadar boşluk bırakılır.',
  },
  {
    title: 'Renk Kullanımı',
    detail: 'Logo yalnızca tanımlı marka renkleriyle ve kurumsal zeminlerde kullanılır.',
  },
  {
    title: 'Oran Koruma',
    detail: 'Logo esnetilmez, döndürülmez ve oranları bozulmaz.',
  },
];

export const CORPORATE_AGREEMENTS: CorporateAgreementItem[] = [
  {
    id: 'anlasma-1',
    name: 'Örnek Kurum A',
    category: 'Kurumsal Firma',
    discountHighlight: '%00 İndirim',
    description: 'Bu alana anlaşmalı kurumun sunduğu avantaj ve koşullar yazılır.',
    logoUrl: '/src/assets/images/gorsel-2.svg',
  },
  {
    id: 'anlasma-2',
    name: 'Örnek Kurum B',
    category: 'Sendika & STK',
    discountHighlight: '%00 İndirim',
    description: 'Bu alana anlaşmalı kurumun sunduğu avantaj ve koşullar yazılır.',
    logoUrl: '/src/assets/images/gorsel-3.svg',
  },
  {
    id: 'anlasma-3',
    name: 'Örnek Kurum C',
    category: 'Kamu & Üniversite',
    discountHighlight: '%00 İndirim',
    description: 'Bu alana anlaşmalı kurumun sunduğu avantaj ve koşullar yazılır.',
    logoUrl: '/src/assets/images/gorsel-1.svg',
  },
  {
    id: 'anlasma-4',
    name: 'Örnek Kurum D',
    category: 'Finans',
    discountHighlight: '%00 İndirim',
    description: 'Bu alana anlaşmalı kurumun sunduğu avantaj ve koşullar yazılır.',
    logoUrl: '/src/assets/images/gorsel-2.svg',
  },
];
