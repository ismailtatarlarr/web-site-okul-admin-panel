import {
  BRAND_COLORS,
  BRAND_GROUP_LOGOS,
  BRAND_GUIDELINE_RULES,
  BRAND_GUIDE_PDF_URL,
  BRAND_PALETTE_IMAGE_URL,
  CORPORATE_AGREEMENTS,
  type BrandColorSwatch,
  type BrandMarkItem,
  type CorporateAgreementItem,
} from './kurumsalExtras';

export interface CorporateMember {
  name: string;
  role: string;
  image?: string;
  fallbackImage?: string;
  tier?: 1 | 2 | 3;
  sectionTitle?: string;
  bio?: string[];
  booksTitle?: string;
  books?: string[];
}

export interface HistoryMilestone {
  year: string;
  title: string;
  description: string;
  image: string;
}

export interface CorporateItem {
  id: string;
  title: string;
  subtitle: string;
  image?: string;
  fallbackImage?: string;
  content: string[];
  mefkureParagraphs?: string[];
  bizKimiz?: string;
  ufkumuz?: string;
  kulupler?: string;
  historyTimeline?: HistoryMilestone[];
  members?: CorporateMember[];
  author?: string;
  youtubeUrl?: string;
  youtubeEmbedUrl?: string;
  anthemVerses?: { verse: string[]; chorus: string[] }[];
  campusDelegations?: {
    campusName: string;
    students: { label: string; image: string; fallbackImage?: string }[];
  }[];
  brandGuidePdfUrl?: string;
  brandPaletteImageUrl?: string;
  brandGroupLogos?: BrandMarkItem[];
  brandColors?: BrandColorSwatch[];
  brandGuidelineRules?: { title: string; detail: string }[];
  agreements?: CorporateAgreementItem[];
}

export interface EducationHighlightCard {
  title: string;
  description: string;
}

export interface RehberlikTabItem {
  id: string;
  title: string;
  stageTag: string;
  paragraphs: string[];
  focusPointsTitle?: string;
  focusPoints?: string[];
  closingParagraphs?: string[];
}

export interface EducationMenuItem {
  id: string;
  label: string;
  subtitle: string;
  eyebrow: string;
  image: string;
  fallbackImage?: string;
  paragraphs: string[];
  bulletTitle?: string;
  bullets?: string[];
  closingParagraphs?: string[];
  cards?: EducationHighlightCard[];
  rehberlikTabs?: RehberlikTabItem[];
}

const IMG_1 = '/src/assets/images/gorsel-1.svg';
const IMG_2 = '/src/assets/images/gorsel-2.svg';
const IMG_3 = '/src/assets/images/gorsel-3.svg';
const PERSON = '/src/assets/images/kisi.svg';

const FILLER =
  'Bu alana okulunuzun eğitim yaklaşımını anlatan metin yazılır. Metni src/data/corporateAndEducation.ts dosyasından değiştirebilirsiniz.';

export const EDUCATION_MENU_ITEMS: EducationMenuItem[] = [
  {
    id: 'hayat-denge-modeli',
    label: 'Bütüncül Eğitim Modeli',
    subtitle: 'Okulumuzun Çatı Eğitim Yaklaşımı',
    eyebrow: 'Eğitim Modeli · Çatı Eğitim Felsefesi',
    image: IMG_1,
    paragraphs: [
      'Eğitim modelimiz, insana bütün yönleriyle bakan kapsamlı bir anlayışa sahiptir. Zihinsel, duygusal, fiziksel ve ahlaki gelişimi bir bütün olarak ele alır.',
      'Öğrencinin biricikliğini esas alır; her bireyin öğrenme biçiminin, motivasyonunun ve gelişim yolunun kendine özgü olduğunu kabul eder.',
      FILLER,
    ],
    cards: [
      {
        title: 'Zihinsel Gelişim',
        description:
          'Sorgulayan, analiz eden, bilgiyi ezberlemek yerine anlamlandıran ve üretime dönüştüren düşünme disiplini.',
      },
      {
        title: 'Duygusal Denge',
        description:
          'Kendini tanıyan, duygularını ifade edebilen, empati kuran ve iç dünyasıyla barışık bireyler.',
      },
      {
        title: 'Fiziksel Yetkinlik',
        description:
          'Sağlıklı yaşam alışkanlıkları, spor, doğa ve psikomotor becerilerle desteklenen bedensel bütünlük.',
      },
      {
        title: 'Ahlaki Olgunluk',
        description: 'Şahsiyet, sorumluluk ve vicdan merkezli duruş.',
      },
    ],
  },
  {
    id: 'hayata-dokunma-modeli',
    label: 'Okul Öncesi Dönemi',
    subtitle: 'Anaokulu · Hayatla Kurulan İlk Sağlam Temas',
    eyebrow: 'Okul Öncesi · Keşif Dönemi',
    image: IMG_3,
    paragraphs: [
      'Okul öncesi dönemde oyun, doğa ve duyusal deneyimler üzerinden çocuğun merak ve güven duygusunu besliyoruz.',
      FILLER,
    ],
    bulletTitle: 'Dönemin Odak Noktaları',
    bullets: [
      'Oyun temelli öğrenme',
      'Doğa atölyeleri',
      'Çift dilli erken dil edinimi',
      'Duyusal ve psikomotor gelişim takibi',
    ],
  },
  {
    id: 'ortak-dil-olusturma-donemi',
    label: 'İlkokul Dönemi',
    subtitle: 'Temel Beceriler ve Ortak Dil',
    eyebrow: 'İlkokul · Temel Beceriler Dönemi',
    image: IMG_2,
    paragraphs: [
      'İlkokul döneminde okuma-yazma, matematik ve değerler eğitimiyle öğrencilerimizin ortak bir öğrenme dilini kazanmasını hedefliyoruz.',
      FILLER,
    ],
    bulletTitle: 'Dönemin Odak Noktaları',
    bullets: ['Okuma kültürü', 'Analitik matematik', 'Yoğun İngilizce', 'Sanat ve spor atölyeleri'],
  },
  {
    id: 'dusunme-duyus-becerileri',
    label: 'Ortaokul Dönemi',
    subtitle: 'Akademik Disiplin ve Düşünme Becerileri',
    eyebrow: 'Ortaokul · Düşünme ve Duyuş Dönemi',
    image: IMG_1,
    paragraphs: [
      'Ortaokulda düzenli akademik takip, birebir koçluk ve proje tabanlı çalışmalarla öğrencilerimizi sınavlara ve hayata hazırlıyoruz.',
      FILLER,
    ],
    bulletTitle: 'Dönemin Odak Noktaları',
    bullets: ['Kişiye özgü koçluk', 'STEM ve robotik', 'İkinci yabancı dil', 'Felsefe seminerleri'],
  },
  {
    id: 'universal-donem',
    label: 'Lise Dönemi',
    subtitle: 'Küresel Vizyon ve Üniversite Hazırlığı',
    eyebrow: 'Lise · Üniversal Dönem',
    image: IMG_2,
    paragraphs: [
      'Lise döneminde hedef odaklı sınav stratejileri, kariyer planlama ve uluslararası vizyonla öğrencilerimizi üniversiteye taşıyoruz.',
      FILLER,
    ],
    bulletTitle: 'Dönemin Odak Noktaları',
    bullets: ['Hedef odaklı TYT-AYT çalışmaları', 'Mentörlük', 'Değişim programları', 'Kariyer günleri'],
  },
  {
    id: 'rehberlik',
    label: 'Rehberlik ve PDR',
    subtitle: 'Psikolojik Danışmanlık ve Rehberlik Hizmetleri',
    eyebrow: 'Rehberlik · Bireye Özgü Destek',
    image: IMG_3,
    paragraphs: [
      'Rehberlik servisimiz her kademede öğrencinin akademik, duygusal ve sosyal gelişimini düzenli olarak takip eder.',
    ],
    rehberlikTabs: [
      {
        id: 'anaokulu-rehberlik',
        title: 'Anaokulu Rehberliği',
        stageTag: 'Anaokulu',
        paragraphs: ['Okula uyum, duygusal gelişim ve aile iş birliği çalışmaları yürütülür.', FILLER],
        focusPointsTitle: 'Odak Noktaları',
        focusPoints: ['Okula uyum', 'Sosyal beceriler', 'Aile görüşmeleri'],
      },
      {
        id: 'ilkokul-rehberlik',
        title: 'İlkokul Rehberliği',
        stageTag: 'İlkokul',
        paragraphs: ['Öğrenme stilleri, akran ilişkileri ve değerler eğitimi çalışmaları yürütülür.', FILLER],
        focusPointsTitle: 'Odak Noktaları',
        focusPoints: ['Öğrenme stilleri', 'Akran ilişkileri', 'Verimli ders çalışma'],
      },
      {
        id: 'ortaokul-rehberlik',
        title: 'Ortaokul Rehberliği',
        stageTag: 'Ortaokul',
        paragraphs: ['Ergenlik dönemi desteği, sınav kaygısı ve zaman yönetimi çalışmaları yürütülür.', FILLER],
        focusPointsTitle: 'Odak Noktaları',
        focusPoints: ['Sınav kaygısı', 'Zaman yönetimi', 'Hedef belirleme'],
      },
      {
        id: 'lise-rehberlik',
        title: 'Lise Rehberliği',
        stageTag: 'Lise',
        paragraphs: ['Kariyer planlama, bölüm tercihi ve üniversite sürecinde bireysel destek verilir.', FILLER],
        focusPointsTitle: 'Odak Noktaları',
        focusPoints: ['Kariyer planlama', 'Bölüm tercihi', 'Motivasyon'],
      },
    ],
  },
  {
    id: 'sinirsiz-egitim',
    label: 'Sınırsız Eğitim',
    subtitle: 'Okul Sınırlarını Aşan Öğrenme',
    eyebrow: 'Eğitim · Sınırsız Öğrenme',
    image: IMG_1,
    paragraphs: [
      'Sınırsız eğitim anlayışımız; sınıf duvarlarını aşan geziler, atölyeler ve dijital kaynaklarla öğrenmeyi her yere taşır.',
      FILLER,
    ],
  },
];

const PLACEHOLDER_MEMBERS: CorporateMember[] = [
  { name: 'Ad Soyad', role: 'Görev Unvanı', image: PERSON },
  { name: 'Ad Soyad', role: 'Görev Unvanı', image: PERSON },
  { name: 'Ad Soyad', role: 'Görev Unvanı', image: PERSON },
];

export const CORPORATE_ITEMS: CorporateItem[] = [
  {
    id: 'hakkimizda',
    title: 'Hakkımızda',
    subtitle: 'Okulumuzun Hikâyesi ve Değerleri',
    image: IMG_1,
    content: [
      'Bu alana okulunuzun kısa tanıtımı yazılır.',
      'Okulumuz, bilgiyi hikmetle, akademik başarıyı karakter eğitimiyle buluşturma idealiyle yola çıkmıştır.',
    ],
    mefkureParagraphs: ['Bu alana okulunuzun ideali ve yönelimi yazılır.'],
    bizKimiz: 'Bu alana okulunuzu tanımlayan kısa metin yazılır.',
    ufkumuz: 'Bu alana okulunuzun uzun vadeli hedefleri yazılır.',
    kulupler: 'Bu alana okulunuzun öğrenci kulüpleri veya özel programları yazılır.',
    historyTimeline: [
      { year: '2000', title: 'Kuruluş', description: 'Bu alana kuruluş hikâyesi yazılır.', image: IMG_2 },
      { year: '2010', title: 'Yeni Kampüs', description: 'Bu alana gelişim aşaması yazılır.', image: IMG_3 },
      { year: '2020', title: 'Dijital Dönüşüm', description: 'Bu alana gelişim aşaması yazılır.', image: IMG_1 },
    ],
  },
  {
    id: 'yonetim-kurulu',
    title: 'Yönetim Kurulu',
    subtitle: 'Kurumsal Yönetişim ve Stratejik Liderlik',
    image: IMG_2,
    content: ['Yönetim Kurulu, kurumsal gelişimi ve akademik standartları güvence altına alır.'],
    members: PLACEHOLDER_MEMBERS.map((m) => ({
      ...m,
      role: 'Yönetim Kurulu Üyesi',
      bio: ['Bu alana kısa özgeçmiş yazılır.'],
    })),
  },
  {
    id: 'yonetim-kadrosu',
    title: 'Yönetim Ekibimiz (İdari Kadromuz)',
    subtitle: 'Akademik ve İdari Liderlik',
    image: IMG_3,
    content: ['Genel müdürlük, koordinatörlükler ve kampüs yöneticilerimiz.'],
    members: [
      { name: 'Ad Soyad', role: 'Genel Müdür', tier: 1, image: PERSON },
      { name: 'Ad Soyad', role: 'Genel Müdür Yardımcısı', tier: 2, image: PERSON },
      { name: 'Ad Soyad', role: 'Akademik Koordinatör', tier: 2, image: PERSON },
      { name: 'Ad Soyad', role: 'Kampüs Müdürü', tier: 3, image: PERSON },
      { name: 'Ad Soyad', role: 'Kampüs Müdürü', tier: 3, image: PERSON },
    ],
  },
  {
    id: 'ogretmenlerimiz',
    title: 'Öğretmenlerimiz',
    subtitle: 'Alanında Uzman Eğitim Kadromuz',
    image: IMG_1,
    content: ['Öğrencilerimizin gelişimine emek veren öğretmenlerimiz.'],
    members: [
      { name: 'Ad Soyad', role: 'Matematik Öğretmeni', image: PERSON },
      { name: 'Ad Soyad', role: 'Türkçe Öğretmeni', image: PERSON },
      { name: 'Ad Soyad', role: 'İngilizce Öğretmeni', image: PERSON },
      { name: 'Ad Soyad', role: 'Fen Bilimleri Öğretmeni', image: PERSON },
      { name: 'Ad Soyad', role: 'Sınıf Öğretmeni', image: PERSON },
      { name: 'Ad Soyad', role: 'Okul Öncesi Öğretmeni', image: PERSON },
      { name: 'Ad Soyad', role: 'Görsel Sanatlar Öğretmeni', image: PERSON },
      { name: 'Ad Soyad', role: 'Beden Eğitimi Öğretmeni', image: PERSON },
    ],
  },
  {
    id: 'okul-marsi',
    title: 'Okul Marşı',
    subtitle: 'Kurumsal Marşımız',
    image: IMG_1,
    author: 'Söz ve Müzik: Ad Soyad',
    content: ['Törenlerimizin ve ortak heyecanımızın simgesi.'],
    anthemVerses: [
      {
        verse: ['Her sabah bilgiyle, sevgiyle açılır bütün yollar,', 'Akıl ve vicdanla kurarız yarınları.'],
        chorus: ['Biz bu okulun çocukları,', 'Aydınlık yarınların yolcuları.'],
      },
    ],
  },
  {
    id: 'kurumsal-kimlik-klavuzu',
    title: 'Kurumsal Kimlik Kılavuzu',
    subtitle: 'Logo, Renk ve Kullanım İlkeleri',
    image: IMG_2,
    content: ['Marka değerlerimizin doğru kullanımı için temel ilkeler.'],
    brandGuidePdfUrl: BRAND_GUIDE_PDF_URL,
    brandPaletteImageUrl: BRAND_PALETTE_IMAGE_URL,
    brandGroupLogos: BRAND_GROUP_LOGOS,
    brandColors: BRAND_COLORS,
    brandGuidelineRules: BRAND_GUIDELINE_RULES,
  },
  {
    id: 'genc-danisma-kurulu',
    title: 'Genç Danışma Kurulu',
    subtitle: 'Öğrenci Temsilcilerimiz',
    image: IMG_3,
    content: ['Kampüslerimizi temsil eden öğrenci delegasyonları.'],
    campusDelegations: [
      {
        campusName: 'Merkez Kampüs',
        students: [
          { label: 'Öğrenci Temsilcisi', image: PERSON },
          { label: 'Öğrenci Temsilcisi', image: PERSON },
        ],
      },
    ],
  },
  {
    id: 'danisma-kurulu',
    title: 'Danışma Kurulu',
    subtitle: 'Akademik Bilim ve İstişare Kurulu',
    image: IMG_1,
    content: ['Alanında uzman akademisyenler ve eğitim bilimcilerden oluşur.'],
    members: PLACEHOLDER_MEMBERS.map((m) => ({ ...m, role: 'Danışma Kurulu Üyesi' })),
  },
  {
    id: 'kurumsal-anlasmalar',
    title: 'Kurumsal Anlaşmalar',
    subtitle: 'Anlaşmalı Kurum ve Kuruluşlar',
    image: IMG_2,
    content: ['Velilerimize özel avantaj sunan anlaşmalı kurumlar.'],
    agreements: CORPORATE_AGREEMENTS,
  },
];
