import type { ProjectItem } from './burslarAndProjeler';

const IMG_1 = '/src/assets/images/gorsel-1.svg';
const IMG_2 = '/src/assets/images/gorsel-2.svg';
const IMG_3 = '/src/assets/images/gorsel-3.svg';

const FILLER = 'Bu alana yarışmanın amacı ve kapsamı yazılır. Metni src/data dosyalarından değiştirebilirsiniz.';

export const NATIONAL_COMPETITION_ITEMS: ProjectItem[] = [
  {
    id: 'cocuk-eli-resim',
    label: 'Resim Yarışması',
    subtitle: 'Ulusal Çocuk Resim Yarışması · Okul Öncesi ve İlkokul',
    eyebrow: 'Ulusal Yarışmalar · Görsel Sanatlar',
    image: IMG_3,
    eventMeta: { theme: 'Serbest Tema', date: 'Bahar Dönemi', deadline: 'Duyurulacak', fee: 'Ücretsiz Katılım' },
    applyUrl: '#',
    applyLabel: 'Yarışmaya Başvur',
    sections: [
      {
        heading: 'Yarışmanın Amacı ve Kapsamı',
        paragraphs: [FILLER],
        bullets: ['Serbest teknik', 'Kademelere göre ayrı değerlendirme', 'Dereceye girenlere ödül töreni'],
      },
    ],
    gallery: [],
    pastPrograms: [],
  },
  {
    id: 'robot-sampiyonasi',
    label: 'Robot Şampiyonası',
    subtitle: 'Ulusal Robotik ve Kodlama Şampiyonası',
    eyebrow: 'Ulusal Yarışmalar · Robotik',
    image: IMG_1,
    eventMeta: { date: 'Yıllık', venue: 'Merkez Kampüs', fee: 'Ücretsiz Katılım' },
    applyUrl: '#',
    applyLabel: 'Yarışmaya Başvur',
    sections: [{ heading: 'Yarışmanın Amacı ve Kapsamı', paragraphs: [FILLER] }],
    gallery: [],
    pastPrograms: [],
  },
  {
    id: 'izdusum-resim',
    label: 'Resim Sergisi Yarışması',
    subtitle: 'Ortaokul ve Lise Resim Yarışması',
    eyebrow: 'Ulusal Yarışmalar · Görsel Sanatlar',
    image: IMG_2,
    eventMeta: { date: 'Yıllık', fee: 'Ücretsiz Katılım' },
    sections: [{ heading: 'Yarışmanın Amacı ve Kapsamı', paragraphs: [FILLER] }],
    gallery: [],
    pastPrograms: [],
  },
  {
    id: 'dus-golgesi-kisa-film',
    label: 'Kısa Film Yarışması',
    subtitle: 'Lise Öğrencileri Kısa Film Yarışması',
    eyebrow: 'Ulusal Yarışmalar · Sinema',
    image: IMG_3,
    eventMeta: { date: 'Yıllık', fee: 'Ücretsiz Katılım' },
    sections: [{ heading: 'Yarışmanın Amacı ve Kapsamı', paragraphs: [FILLER] }],
    gallery: [],
    pastPrograms: [],
  },
  {
    id: 'ingilizce-sunum-yarismasi',
    label: 'İngilizce Sunum Yarışması',
    subtitle: 'Ortaokul ve Lise İngilizce Sunum Yarışması',
    eyebrow: 'Ulusal Yarışmalar · Yabancı Dil',
    image: IMG_1,
    eventMeta: { date: 'Yıllık', fee: 'Ücretsiz Katılım' },
    sections: [{ heading: 'Yarışmanın Amacı ve Kapsamı', paragraphs: [FILLER] }],
    gallery: [],
    pastPrograms: [],
  },
];
