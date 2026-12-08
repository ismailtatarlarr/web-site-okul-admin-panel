export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  image: string;
  mobileImage?: string;
  video?: string;
  mobileVideo?: string;
  onlyImage?: boolean;
  primaryCtaLabel: string;
  primaryCtaType: 'modal' | 'external' | 'scroll';
  primaryCtaHref?: string;
  secondaryCtaLabel: string;
  secondaryCtaType: 'video' | 'scroll' | 'modal' | 'external';
  secondaryCtaHref?: string;
}

export interface StatCounterItem {
  id: string;
  target: number;
  prefix?: string;
  suffix?: string;
  useGrouping?: boolean;
  label: string;
  description: string;
  iconKey: 'award' | 'building' | 'users' | 'graduation';
}

export interface EducationStage {
  id: string;
  title: string;
  modelPhase: string;
  subtitle: string;
  ageRange: string;
  description: string;
  image: string;
  highlights: string[];
}

export interface ApproachPillar {
  id: string;
  title: string;
  shortTitle: string;
  iconKey: 'award' | 'heart' | 'globe' | 'cpu' | 'users';
  badge: string;
  description: string;
  image: string;
  features: string[];
  metricLabel: string;
  metricValue: string;
}

export interface Campus {
  id: string;
  name: string;
  city: string;
  district: string;
  grades: string[];
  address: string;
  mapLocation?: string;
  phone: string;
  email?: string;
  image: string;
  features: string[];
}

export interface NewsItem {
  id: string;
  date: string;
  category: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  pdfUrl?: string;
  pdfTitle?: string;
}

export type CorporateTabId =
  | 'biz-kimiz'
  | 'yonetim-kurulu'
  | 'yonetim-kadrosu'
  | 'danisma-kurulu'
  | 'okul-marsi'
  | 'kurumsal-kimlik';

export interface CorporateCardItem {
  title: string;
  roleOrTag: string;
  description: string;
}

export interface CorporateSection {
  id: CorporateTabId;
  title: string;
  shortDesc: string;
  eyebrow: string;
  headline: string;
  summary: string;
  highlights?: { label: string; text: string }[];
  cards?: CorporateCardItem[];
  anthemVerses?: string[];
}

// Okulun tum yer tutucu bilgileri bu dosyadadir. Kendi okulunuza gore degistirin.
export const BURSLULUK_URL = '#';
export const BILGI_AL_URL = '#';
export const OKUL_DIJITAL_URL = '#';
export const OKUL_STORE_URL = '#';
export const CALL_CENTER_DISPLAY = '0XXX XXX XX XX';
export const CALL_CENTER_HREF = 'tel:+900000000000';
export const CONTACT_EMAIL = 'ornek@alanadi.com';
export const CONTACT_EMAIL_HREF = 'mailto:ornek@alanadi.com';
export const HR_APPLY_URL = '#';

const IMG_1 = '/src/assets/images/gorsel-1.svg';
const IMG_2 = '/src/assets/images/gorsel-2.svg';
const IMG_3 = '/src/assets/images/gorsel-3.svg';

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    eyebrow: 'Yeni Eğitim Öğretim Yılı Kayıtları Başladı',
    title: 'Geleceği Değerlerle İnşa Eden Eğitim:',
    highlight: 'Bütüncül Eğitim Modeli',
    description:
      'Akademik başarıyı karakter gelişimi ve dijital çağın yetkinlikleriyle birleştiren bütüncül eğitim yaklaşımıyla tanışın.',
    image: IMG_1,
    video: 'tanitim.mp4',
    mobileVideo: 'tanitim-mobil.mp4',
    primaryCtaLabel: 'Ön Kayıt / Bilgi Al',
    primaryCtaType: 'external',
    primaryCtaHref: BILGI_AL_URL,
    secondaryCtaLabel: 'Tanıtım Filmini İzle',
    secondaryCtaType: 'video',
  },
  {
    id: 'banner-kayit',
    onlyImage: true,
    eyebrow: '',
    title: 'Kayıtlarımız Başladı',
    highlight: '',
    description: '',
    image: '/src/assets/images/banner-kayit.svg',
    mobileImage: '/src/assets/images/banner-kayit-mobil.svg',
    primaryCtaLabel: 'Ön Kayıt Formu',
    primaryCtaType: 'external',
    primaryCtaHref: '#',
    secondaryCtaLabel: '',
    secondaryCtaType: 'scroll',
  },
  {
    id: 'banner-burs',
    onlyImage: true,
    eyebrow: '',
    title: 'Bursluluk Sınavı',
    highlight: '',
    description: '',
    image: '/src/assets/images/banner-burs.svg',
    mobileImage: '/src/assets/images/banner-burs-mobil.svg',
    primaryCtaLabel: 'Hemen Başvur',
    primaryCtaType: 'external',
    primaryCtaHref: '#',
    secondaryCtaLabel: '',
    secondaryCtaType: 'scroll',
  },
  {
    id: 'slide-2',
    eyebrow: 'Bursluluk Sınavı Başvuruları Başladı',
    title: 'Başarını Ödüllendir,',
    highlight: 'Geleceğine Güçlü Bir Adım At',
    description:
      'Farklı sınıf düzeylerindeki öğrencilere eğitim bursu fırsatı sunan Bursluluk Sınavı için hemen başvurun.',
    image: IMG_2,
    primaryCtaLabel: 'Sınava Hemen Başvur',
    primaryCtaType: 'external',
    primaryCtaHref: BURSLULUK_URL,
    secondaryCtaLabel: 'Kampüsleri İncele',
    secondaryCtaType: 'scroll',
    secondaryCtaHref: '#kampusler',
  },
  {
    id: 'slide-3',
    eyebrow: 'Çift Dilli Eğitim ve Teknoloji Atölyeleri',
    title: 'Dijital Çağın Yetkinlikleriyle Donanmış',
    highlight: 'Mutlu ve Üretken Bireyler',
    description:
      'Uluslararası standartlarda yabancı dil edinimi, robotik ligleri ve dijital okuryazarlık ile öğrencilerimizi yarına hazırlıyoruz.',
    image: IMG_3,
    primaryCtaLabel: 'Eğitim Modelini Keşfet',
    primaryCtaType: 'scroll',
    primaryCtaHref: '#hayat-denge-modeli',
    secondaryCtaLabel: 'Ön Kayıt Talebi Oluştur',
    secondaryCtaType: 'external',
    secondaryCtaHref: BILGI_AL_URL,
  },
];

export const STAT_COUNTERS: StatCounterItem[] = [
  {
    id: 'exp',
    target: 20,
    suffix: '+',
    label: 'Yıllık Eğitim Tecrübesi',
    description: 'Köklü akademik gelenek ve güven',
    iconKey: 'award',
  },
  {
    id: 'campus',
    target: 5,
    suffix: '+',
    label: 'Kampüs',
    description: 'Modern donanımlı güvenli öğrenme ortamları',
    iconKey: 'building',
  },
  {
    id: 'students',
    target: 1000,
    suffix: '+',
    useGrouping: true,
    label: 'Mutlu Öğrenci ve Mezun',
    description: 'Değerleriyle donanmış büyük okul ailesi',
    iconKey: 'users',
  },
  {
    id: 'placement',
    target: 90,
    prefix: '%',
    label: 'Yerleştirme Başarısı',
    description: 'Hedef odaklı sınav hazırlığı ve birebir akademik koçluk',
    iconKey: 'graduation',
  },
];

export const EDUCATION_STAGES: EducationStage[] = [
  {
    id: 'anaokulu',
    title: 'Anaokulu',
    modelPhase: 'Hayata Dokunma Dönemi',
    subtitle: 'Keşfeden Nesiller',
    ageRange: '3 - 6 Yaş',
    description:
      'Oyun temelli öğrenme, doğa atölyeleri ve çift dilli erken çocukluk programlarıyla çocuğunuzun güven ve keşif duygusunu besliyoruz.',
    image: IMG_3,
    highlights: [
      'Çift Dilli İngilizce Edinimi',
      'Doğa Temelli Atölyeler',
      'Değerler Eğitimi',
      'Duyusal ve Psikomotor Gelişim Takibi',
    ],
  },
  {
    id: 'ilkokul',
    title: 'İlkokul',
    modelPhase: 'Ortak Dil Oluşturma Dönemi',
    subtitle: 'Temel Beceriler ve Değerler Eğitimi',
    ageRange: '1 - 4. Sınıflar',
    description:
      'Güçlü okuma-yazma ve matematik temellerini; robotik kodlama, sanat, spor ve karakter eğitimiyle dengeli bir biçimde bütünleştiriyoruz.',
    image: IMG_2,
    highlights: [
      'Okuma Kültürü',
      'Analitik Matematik',
      'Yoğun İngilizce',
      'Bireysel Yetenek ve Beceri Atölyeleri',
    ],
  },
  {
    id: 'ortaokul',
    title: 'Ortaokul',
    modelPhase: 'Düşünme ve Duyuş Becerileri',
    subtitle: 'Akademik Disiplin ve LGS Hazırlık',
    ageRange: '5 - 8. Sınıflar',
    description:
      'Yeni nesil soru çözüm teknikleri, düzenli akademik takip ve birebir koçluk ile öğrencilerimizi LGS ve hayata hazırlıyoruz.',
    image: IMG_1,
    highlights: [
      'Kişiye Özgü LGS Koçluk Sistemi',
      'Proje Tabanlı STEM ve Robotik',
      'İkinci Yabancı Dil Seçenekleri',
      'Düşünce ve Felsefe Seminerleri',
    ],
  },
  {
    id: 'lise',
    title: 'Anadolu & Fen Lisesi',
    modelPhase: 'Üniversal Dönem',
    subtitle: 'YKS Başarısı ve Küresel Vizyon',
    ageRange: '9 - 12. Sınıflar',
    description:
      'Seçkin üniversitelere uzanan yolda; güçlü TYT-AYT kampları, proje çalışmaları ve uluslararası vizyon sunuyoruz.',
    image: IMG_2,
    highlights: [
      'Hedef Odaklı TYT - AYT Stratejileri',
      'Üniversite Akademisyenleriyle Seminerler',
      'Uluslararası Değişim Programları',
      'Kariyer Planlama ve Mentörlük',
    ],
  },
];

export const APPROACH_PILLARS: ApproachPillar[] = [
  {
    id: 'akademik',
    title: 'Akademik Mükemmeliyet ve Sınav Hazırlık',
    shortTitle: 'Akademik Mükemmeliyet',
    iconKey: 'award',
    badge: 'Ölçme ve Tam Öğrenme',
    description:
      'Her öğrencinin öğrenme hızını ve tarzını analiz eden ölçme-değerlendirme sistemiyle eksik konu bırakmıyor; sınav süreçlerini okul içinde zirveye taşıyoruz.',
    image: IMG_2,
    features: [
      'Haftalık deneme analizi ve kişiye özel etüt planlaması',
      'Soru çözüm ofisleri ve birebir akademik danışmanlık',
      'Disiplinlerarası kavrayış',
      'Merkezi sınav simülasyonları',
    ],
    metricLabel: 'Yerleşme Oranı',
    metricValue: '%00',
  },
  {
    id: 'degerler',
    title: 'Değerler Eğitimi ve Karakter İnşası',
    shortTitle: 'Değerler Eğitimi',
    iconKey: 'heart',
    badge: 'Köklerden Geleceğe',
    description:
      'Eğitimin merkezinde; kendi değerleriyle barışık, vicdanlı, sorumluluk sahibi bireyler yetiştirmek yer alır. Akademik başarıyı ahlaki olgunlukla taçlandırıyoruz.',
    image: IMG_3,
    features: [
      'Yaş gruplarına özel şahsiyet atölyeleri',
      'Sosyal sorumluluk ve gönüllülük projeleri',
      'Okuma ve kültür çalışmaları',
      'Aile katılımını merkeze alan değerler takvimi',
    ],
    metricLabel: 'Sosyal Sorumluluk Projesi',
    metricValue: '00+ / Yıl',
  },
  {
    id: 'dil',
    title: 'Yabancı Dil ve Uluslararası Vizyon',
    shortTitle: 'Yabancı Dil ve Vizyon',
    iconKey: 'globe',
    badge: 'Dil Eğitimi',
    description:
      'Dil öğretimini ezberden çıkarıp yaşamın bir parçasına dönüştürüyoruz. İngilizce eğitiminin yanı sıra ikinci yabancı dil ve uluslararası projelerle küresel vatandaşlar yetiştiriyoruz.',
    image: IMG_1,
    features: [
      'Anaokulundan itibaren konuşma ve dinleme odaklı eğitim',
      'İkinci yabancı dil seçenekleri',
      'Uluslararası münazara konferansları',
      'Yaz okulları ve sertifika hazırlık',
    ],
    metricLabel: 'Haftalık Yoğun Dil Saati',
    metricValue: '00 Saate Kadar',
  },
  {
    id: 'stem',
    title: 'Kodlama ve STEM Atölyeleri',
    shortTitle: 'Kodlama ve STEM',
    iconKey: 'cpu',
    badge: 'Üreten Takımlar',
    description:
      'Teknolojiyi sadece tüketen değil, etik değerler çerçevesinde üreten nesiller yetiştiriyoruz. Öğrencilerimiz robotik ve kodlama atölyelerinde geliştirdikleri projelerle yarışmalara katılıyor.',
    image: IMG_3,
    features: [
      'Dijital okuryazarlık ve kodlama atölyeleri',
      'Robotik ligleri ve yarışma hazırlığı',
      '3D tasarım ve elektronik devre laboratuvarları',
      'Proje mentörlüğü',
    ],
    metricLabel: 'Ulusal ve Küresel Ödül',
    metricValue: '00+ Derece',
  },
  {
    id: 'pdr',
    title: 'Psikolojik Danışmanlık ve Rehberlik (PDR)',
    shortTitle: 'PDR ve Öğrenci Koçluğu',
    iconKey: 'users',
    badge: 'Bireye Özgü Yaklaşım',
    description:
      'Her çocuk biriciktir ilkesiyle hareket eden uzman PDR kadromuz; akademik gelişimin yanında öğrencinin duygusal dayanıklılığını, akran ilişkilerini ve kariyer eğilimlerini düzenli olarak takip eder.',
    image: IMG_1,
    features: [
      'Dönem başı gelişim envanterleri',
      'Düzenli veli geri bildirim görüşmeleri ve seminerler',
      'Sınav kaygısı, zaman yönetimi ve motivasyon atölyeleri',
      'Üstün potansiyelli öğrencilere özel takip',
    ],
    metricLabel: 'Veli Memnuniyet Skoru',
    metricValue: '%00',
  },
];

export const CAMPUSES: Campus[] = [
  {
    id: 'kampus-1',
    name: 'Merkez Kampüs',
    city: 'Şehir',
    district: 'İlçe',
    grades: ['Okul Öncesi', 'İlkokul', 'Ortaokul', 'Anadolu Lisesi'],
    address: 'Mahalle, Cadde, No - İlçe / Şehir',
    mapLocation: 'Kızılay, Ankara',
    phone: '0XXX XXX XX XX',
    email: 'ornek@alanadi.com',
    image: IMG_1,
    features: ['Ekoloji Bahçesi', 'Kapalı Spor Salonu', 'Dijital Kütüphane'],
  },
  {
    id: 'kampus-2',
    name: 'İkinci Kampüs',
    city: 'Şehir',
    district: 'İlçe',
    grades: ['Okul Öncesi', 'İlkokul', 'Ortaokul'],
    address: 'Mahalle, Cadde, No - İlçe / Şehir',
    mapLocation: 'Kadıköy, İstanbul',
    phone: '0XXX XXX XX XX',
    email: 'ornek@alanadi.com',
    image: IMG_2,
    features: ['Modern Derslikler', 'STEM Atölyesi', 'Güvenli Kampüs'],
  },
  {
    id: 'kampus-3',
    name: 'Üçüncü Kampüs',
    city: 'Başka Şehir',
    district: 'İlçe',
    grades: ['Okul Öncesi', 'İlkokul', 'Ortaokul', 'Anadolu Lisesi', 'Fen Lisesi'],
    address: 'Mahalle, Cadde, No - İlçe / Şehir',
    mapLocation: 'Konak, İzmir',
    phone: '0XXX XXX XX XX',
    email: 'ornek@alanadi.com',
    image: IMG_3,
    features: ['Fen Laboratuvarları', 'Sınav Kamp Merkezi', 'Konferans Salonu'],
  },
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'n1',
    date: '18 Kasım 2026',
    category: 'Başarı',
    title: 'Robotik Takımımız Yarışmada Birinci Oldu',
    excerpt:
      'Robotik atölyesi öğrencilerimiz, geliştirdikleri otonom tarım robotuyla yarışmada dereceye girdi.',
    content:
      'Bu alana haberin tam metni yazılır. Okulun STEM atölyelerinde yetişen öğrencilerden oluşan takım, sürdürülebilir tarım için otonom sulama ve hastalık tespiti yapan akıllı bir sistem geliştirdi.',
    image: IMG_1,
  },
  {
    id: 'n2',
    date: '05 Kasım 2026',
    category: 'Bursluluk ve Kayıt',
    title: 'Bursluluk Sınavı Başvuruları Başladı',
    excerpt:
      'Farklı sınıf düzeylerindeki öğrencilere eğitim bursu fırsatı sunan sınav tüm kampüslerde uygulanacak.',
    content:
      'Bu alana duyurunun tam metni yazılır. Çevrim içi kayıtlar açıldı; başarılı olan adaylar eğitim bursu imkânlarından yararlanabilecek.',
    image: IMG_2,
  },
  {
    id: 'n3',
    date: '22 Ekim 2026',
    category: 'Eğitim Zirvesi',
    title: 'Akademik Vizyon Çalıştayı Gerçekleştirildi',
    excerpt:
      'Eğitim liderleri, akademisyenler ve rehberlik uzmanları geleceğin okul kültürünü konuştu.',
    content:
      'Bu alana etkinliğin tam metni yazılır. Çalıştayda dijital çağda öğretmen rolü, değerler eğitimi ve yabancı dil politikaları ele alındı.',
    image: IMG_3,
  },
  {
    id: 'n4',
    date: '14 Ekim 2026',
    category: 'Uluslararası Vizyon',
    title: 'Münazara Konferansında Öğrenci Diplomasisi',
    excerpt:
      'Lise öğrencilerimizin İngilizce olarak yürüttüğü simülasyonda küresel konular tartışıldı.',
    content:
      'Bu alana etkinliğin tam metni yazılır. Öğrenciler üç gün boyunca İngilizce konuşarak küresel sorunlara yönelik çözüm önergeleri hazırladı.',
    image: IMG_1,
  },
  {
    id: 'n5',
    date: '03 Ekim 2026',
    category: 'Erken Çocukluk',
    title: 'Anaokulunda Doğa Atölyeleri Yeni Döneme Hazır',
    excerpt:
      'Öğrencilerimiz bahçelerde toprağı, mevsim döngülerini ve üretimi deneyimleyerek öğreniyor.',
    content:
      'Bu alana haberin tam metni yazılır. 3-6 yaş grubu öğrenciler kendi fidanlarını yetiştirirken sorumluluk bilincini ve gözlem becerilerini geliştiriyor.',
    image: IMG_3,
  },
  {
    id: 'n6',
    date: '24 Eylül 2026',
    category: 'Akademik Başarı',
    title: 'Derece Öğrencilerimizle Ödül Töreni',
    excerpt:
      'Sınavlarda derece yapan öğrencilerimiz aileleriyle birlikte başarı sevincini paylaştı.',
    content:
      'Bu alana etkinliğin tam metni yazılır. Birebir akademik koçluk sistemiyle hazırlanan öğrencilerimiz hedeflerine ulaştı.',
    image: IMG_2,
  },
];

export const CITIES = ['Tümü', 'Şehir', 'Başka Şehir'];

export const HR_POSITIONS = ['Öğretmenlik', 'İdari Personel', 'Rehberlik / PDR', 'Destek Hizmetleri'];

export const HR_BRANCHES = [
  'Matematik',
  'İngilizce',
  'Sınıf Öğretmenliği',
  'Okul Öncesi Öğretmenliği',
  'Türkçe / Türk Dili ve Edebiyatı',
  'Fen Bilimleri / Fizik / Kimya / Biyoloji',
  'Bilişim Teknolojileri / Robotik',
  'Rehberlik ve Psikolojik Danışmanlık (PDR)',
  'Görsel Sanatlar / Müzik / Beden Eğitimi',
  'İdari Yönetim / Kurumsal İletişim / Destek',
];

export const CORPORATE_SECTIONS: CorporateSection[] = [
  {
    id: 'biz-kimiz',
    title: 'Biz Kimiz?',
    shortDesc: 'Tarihçe, misyon ve vizyon',
    eyebrow: 'Kurumsal Kimlik ve Tarihçe',
    headline: 'Değerlerle Büyüyen Eğitim Yolculuğu',
    summary:
      'Okulumuz, bilgiyi hikmetle, akademik başarıyı karakter eğitimiyle buluşturma idealiyle yola çıktı. Bugün kampüslerimizde okul öncesinden liseye kadar bütüncül eğitim modeliyle düşünen ve üreten nesiller yetiştiriyoruz.',
    highlights: [
      {
        label: 'Misyonumuz',
        text: 'Öğrencilerimizi zihinsel, duygusal, bedensel ve ahlaki yönden dengeli, çağın yetkinlikleriyle donanmış bireyler olarak hayata hazırlamak.',
      },
      {
        label: 'Vizyonumuz',
        text: 'Ulusal ve uluslararası eğitim standartlarına yön veren, güvenle tercih edilen öncü bir eğitim kurumu olmak.',
      },
      {
        label: 'Temel Yaklaşımımız',
        text: 'Her çocuğun biricik potansiyelini keşfeden, öğrenmeyi sevdiren bütüncül okul kültürü.',
      },
    ],
  },
  {
    id: 'yonetim-kurulu',
    title: 'Yönetim Kurulu',
    shortDesc: 'Kurumsal yönetişim ve stratejik liderlik',
    eyebrow: 'Kurumsal Yönetişim',
    headline: 'Eğitimde Sürdürülebilir Kalite ve Stratejik Yönetim',
    summary:
      'Yönetim Kurulu; kurumsal hafızayı çağdaş eğitim yönetimi ilkeleriyle birleştirerek akademik standartları ve kurumsal gelişimi güvence altına alır.',
    cards: [
      {
        title: 'Yönetim Kurulu Başkanlığı',
        roleOrTag: 'Stratejik Vizyon',
        description: 'Kurumun uzun vadeli eğitim vizyonunu ve iş birliklerini yönetir.',
      },
      {
        title: 'Eğitim Politikaları ve Kalite Komisyonu',
        roleOrTag: 'Akademik Standartlar',
        description: 'Eğitim modelinin tüm kampüslerde aynı standartta uygulanmasını koordine eder.',
      },
    ],
  },
  {
    id: 'yonetim-kadrosu',
    title: 'Yönetim Kadrosu',
    shortDesc: 'Genel müdürlük ve akademik koordinatörlükler',
    eyebrow: 'Akademik ve İdari Liderlik',
    headline: 'Sahada Güçlü, Öğrenci Odaklı Profesyonel Kadro',
    summary:
      'Akademik koordinatörlükler, kampüs müdürlükleri ve zümre başkanlıklarımız her öğrencinin gelişimini günlük olarak takip eder.',
    cards: [
      {
        title: 'Genel Müdürlük',
        roleOrTag: 'Merkez İcra ve Kampüs Koordinasyonu',
        description: 'Tüm kampüslerin eğitim-öğretim ve idari işleyişini koordine eder.',
      },
      {
        title: 'Akademik Koordinatörlük',
        roleOrTag: 'Sınav Başarı Stratejileri',
        description: 'Akademik koçluk, deneme analizleri ve hazırlık kamplarını yönetir.',
      },
    ],
  },
  {
    id: 'danisma-kurulu',
    title: 'Danışma Kurulu',
    shortDesc: 'Akademik bilim kurulu',
    eyebrow: 'Bilim ve İstişare Kurulu',
    headline: 'Bilimsel Araştırma ve Pedagojik Rehberlik',
    summary:
      'Alanında uzman akademisyenler ve eğitim bilimcilerden oluşan Danışma Kurulu, müfredatı geleceğin dünyasına göre sürekli günceller.',
    cards: [
      {
        title: 'Eğitim Programları Bilim Kurulu',
        roleOrTag: 'Üniversite İş Birlikleri',
        description: 'Eğitim modelinin pedagojik temelini güncel araştırmalarla destekler.',
      },
      {
        title: 'Çocuk Psikolojisi ve Gelişim Danışmanlığı',
        roleOrTag: 'Sosyal ve Duygusal Dayanıklılık',
        description: 'Öğrenci iyi oluşunu destekleyen rehberlik modellerini geliştirir.',
      },
    ],
  },
  {
    id: 'okul-marsi',
    title: 'Okul Marşı',
    shortDesc: 'Kurumsal marşımız ve ruhu',
    eyebrow: 'Kurumsal Değer ve Coşku',
    headline: 'Bilgiyle Aydınlanan, Değerle Yükselen Nesil',
    summary: 'Törenlerimizin ve ortak heyecanımızın simgesi olan marş, çalışkanlığı ve geleceğe olan inancımızı dizelere taşır.',
    anthemVerses: [
      'Her sabah bilgiyle, sevgiyle açılır bütün yollar,\nAkıl ve vicdanla kurarız yarınları.',
      'El ele yürürüz iyiliğe, doğruya,\nAdımızı yazarız en güzel geleceğe.',
    ],
  },
  {
    id: 'kurumsal-kimlik',
    title: 'Kurumsal Kimlik ve İlkelerimiz',
    shortDesc: 'Marka değerlerimiz',
    eyebrow: 'İlkeler ve Standartlar',
    headline: 'Güven, Samimiyet ve Akademik Ciddiyet',
    summary: 'Marka renklerimiz enerjimizi ve ciddiyetimizi, köklü duruşumuzu temsil eder.',
    highlights: [
      {
        label: 'Akademik Dürüstlük ve Tam Öğrenme',
        text: 'Her öğrencinin kendi hızında ve eksiksiz öğrenmesini esas alan şeffaf ölçme kültürü.',
      },
      {
        label: 'Aile ile Güçlü İş Birliği',
        text: 'Veli, öğretmen ve öğrenci üçgeninde sürekli iletişim ve karşılıklı güven.',
      },
    ],
  },
];
