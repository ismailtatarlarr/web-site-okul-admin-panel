export interface ScholarshipDocGroup {
  category: string;
  items: string[];
}

export interface ScholarshipInfoCard {
  label: string;
  value: string;
}

export interface ScholarshipItem {
  id: string;
  title: string;
  subtitle: string;
  eyebrow: string;
  image: string;
  fallbackImage?: string;
  paragraphs: string[];
  highlights?: string[];
  goalsTitle?: string;
  goals?: string[];
  docGroups?: ScholarshipDocGroup[];
  fileNote?: string;
  examInfoCards?: ScholarshipInfoCard[];
  applyUrl?: string;
  applyLabel?: string;
  hasBhvForm?: boolean;
}

export interface ProjectSectionBlock {
  heading?: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface ProjectGalleryPhoto {
  id: string;
  image: string;
  fallbackImage?: string;
  caption: string;
  tag?: string;
}

export interface ProjectPastEdition {
  id: string;
  year: string;
  badge: string;
  title: string;
  theme?: string;
  date: string;
  venue: string;
  summary: string;
  details: string[];
  highlights: string[];
  metrics?: { label: string; value: string }[];
  image: string;
  fallbackImage?: string;
  gallery: ProjectGalleryPhoto[];
}

export interface ProjectItem {
  id: string;
  label: string;
  subtitle: string;
  eyebrow: string;
  image: string;
  fallbackImage?: string;
  eventMeta?: {
    date?: string;
    time?: string;
    venue?: string;
    theme?: string;
    deadline?: string;
    fee?: string;
  };
  applyUrl?: string;
  applyLabel?: string;
  sections: ProjectSectionBlock[];
  speakersTitle?: string;
  speakers?: string[];
  gallery: ProjectGalleryPhoto[];
  pastProgramsTitle?: string;
  pastPrograms: ProjectPastEdition[];
}

const IMG_1 = '/src/assets/images/gorsel-1.svg';
const IMG_2 = '/src/assets/images/gorsel-2.svg';
const IMG_3 = '/src/assets/images/gorsel-3.svg';

const FILLER = 'Bu alana ilgili metin yazılır. Metni src/data dosyalarından değiştirebilirsiniz.';

export const SCHOLARSHIP_ITEMS: ScholarshipItem[] = [
  {
    id: 'bireysel-bursluluk',
    title: 'Bireysel Bursluluk Sınavı',
    subtitle: 'Öğrencimizin Akademik Düzeyine Özel Bireysel Değerlendirme',
    eyebrow: 'Burslar · Bireysel Başvuru',
    image: IMG_1,
    paragraphs: [
      'Genel sınav takvimi dışında kalan veya uygun tarih ve kampüste bireysel değerlendirmeye girmek isteyen öğrenciler için sunulan özel burs sürecidir.',
      FILLER,
    ],
    highlights: [
      'Aile takvimine uygun esnek randevu',
      'Sınıf seviyesine özel ölçme',
      'Tüm kampüslerde geçerli başvuru',
      'Sınav sonrası birebir geri bildirim görüşmesi',
    ],
    applyUrl: '#',
    applyLabel: 'Bireysel Bursluluk Sınavına Başvur',
  },
  {
    id: 'bir-hayalim-var',
    title: 'Hedef Bursu',
    subtitle: 'Akademik Başarı, Yetenek, Proje ve Yabancı Dil Bursu',
    eyebrow: 'Burslar · Hedef Bursu Projesi',
    image: IMG_2,
    paragraphs: [
      'Eğitimde fırsat eşitliğini sağlamak amacıyla üstün yetenekli ve ihtiyaç sahibi öğrenciler için geliştirilmiş bir burs programıdır.',
      FILLER,
    ],
    goalsTitle: 'Ana Hedefler',
    goals: [
      'Eğitime erişimde fırsat eşitliği sağlamak',
      'Öğrencilerin yeteneklerini bursla desteklemek',
      'Spor, sanat, liderlik ve proje üretme alanlarında burs olanağı sunmak',
    ],
    docGroups: [
      {
        category: 'Akademik Başarı Başvurusu İçin',
        items: ['Karne veya transkript fotokopisi.', 'Varsa yarışma ve sertifika belgeleri.'],
      },
      {
        category: 'Yetenek Başvurusu İçin',
        items: ['Portfolyo veya çalışma örnekleri.', 'Varsa referans mektubu.'],
      },
    ],
    fileNote: 'Başvuru dosyası kampüs yönetimine teslim edilir.',
    hasBhvForm: true,
  },
  {
    id: 'okul-bursluluk-sinavi',
    title: 'Bursluluk Sınavı',
    subtitle: 'Tüm Kampüslerde Yapılan Genel Bursluluk Sınavı',
    eyebrow: 'Burslar · Genel Bursluluk',
    image: IMG_3,
    paragraphs: ['Farklı sınıf düzeylerindeki öğrencilere eğitim bursu fırsatı sunan genel sınavdır.', FILLER],
    examInfoCards: [
      { label: 'Sınav Tarihi', value: 'Duyurulacak' },
      { label: 'Sınav Süresi', value: '00 dakika' },
      { label: 'Soru Sayısı', value: '00' },
    ],
    applyUrl: '#',
    applyLabel: 'Sınava Başvur',
  },
];

export const PROJECT_ITEMS: ProjectItem[] = [
  {
    id: 'moic',
    label: 'Münazara Konferansı',
    subtitle: 'Uluslararası Öğrenci Münazara Konferansı',
    eyebrow: 'Projeler · Uluslararası Vizyon',
    image: IMG_1,
    eventMeta: { date: 'Yıllık', venue: 'Merkez Kampüs', theme: 'Küresel Sorunlar', fee: 'Ücretsiz' },
    applyUrl: '#',
    applyLabel: 'Başvuru Yap',
    sections: [{ heading: 'Etkinliğin Amacı', paragraphs: [FILLER] }],
    gallery: [],
    pastPrograms: [],
  },
  {
    id: 'sempozyum-ve-kongre',
    label: 'Sempozyum ve Kongre',
    subtitle: 'Eğitim Sempozyumu',
    eyebrow: 'Projeler · Akademik Etkinlik',
    image: IMG_2,
    eventMeta: { date: 'Yıllık', venue: 'Merkez Kampüs' },
    sections: [{ heading: 'Etkinliğin Amacı', paragraphs: [FILLER] }],
    gallery: [],
    pastPrograms: [],
  },
  {
    id: 'rehberlik-zirvesi',
    label: 'Rehberlik Zirvesi',
    subtitle: 'Rehberlik ve Psikolojik Danışmanlık Zirvesi',
    eyebrow: 'Projeler · Rehberlik',
    image: IMG_3,
    eventMeta: { date: 'Yıllık', venue: 'Merkez Kampüs' },
    sections: [{ heading: 'Etkinliğin Amacı', paragraphs: [FILLER] }],
    gallery: [],
    pastPrograms: [],
  },
  {
    id: 'erken-cocukluk-zirvesi',
    label: 'Erken Çocukluk Zirvesi',
    subtitle: 'Okul Öncesi Eğitim Zirvesi',
    eyebrow: 'Projeler · Okul Öncesi',
    image: IMG_1,
    eventMeta: { date: 'Yıllık', venue: 'Merkez Kampüs' },
    sections: [{ heading: 'Etkinliğin Amacı', paragraphs: [FILLER] }],
    gallery: [],
    pastPrograms: [],
  },
  {
    id: 'oyp',
    label: 'Öğretmen Yetiştirme Programı',
    subtitle: 'Geleceğin Öğretmenleri İçin Gelişim Programı',
    eyebrow: 'Projeler · Öğretmen Gelişimi',
    image: IMG_2,
    eventMeta: { date: 'Yıllık', venue: 'Merkez Kampüs' },
    sections: [{ heading: 'Programın Amacı', paragraphs: [FILLER] }],
    gallery: [],
    pastPrograms: [],
  },
];
