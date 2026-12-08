export interface CommunitySectionBlock {
  heading?: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface CommunityComparisonRow {
  positive: string;
  negative: string;
}

export interface ClubItem {
  name: string;
  description?: string;
}

export interface ClubStageGroup {
  id: 'ilkokul' | 'ortaokul' | 'lise';
  label: string;
  clubs: ClubItem[];
}

export interface CommunityProgramItem {
  id: string;
  title: string;
  badge: string;
  shortDesc: string;
  cardHighlights: string[];
  image: string;
  eyebrow: string;
  subtitle: string;
  sections: CommunitySectionBlock[];
  comparison?: {
    title: string;
    positiveHeader: string;
    negativeHeader: string;
    rows: CommunityComparisonRow[];
  };
  clubStages?: ClubStageGroup[];
  closingQuote?: string;
}

export const COMMUNITY_PROGRAM_INTRO = {
  eyebrow: 'Toplum Hizmeti Programı',
  title: 'Topluma Fayda Hareketi',
  description:
    'Okulumuzun toplum hizmeti programı, öğrencilerin akademik bilgilerini pratiğe dökmelerine, liderlik ve iletişim becerilerini geliştirmelerine ve topluma katkıda bulunma bilinci kazanmalarına olanak tanır.',
};

const IMG_1 = '/src/assets/images/gorsel-1.svg';
const IMG_2 = '/src/assets/images/gorsel-2.svg';
const IMG_3 = '/src/assets/images/gorsel-3.svg';

const FILLER = 'Bu alana programın açıklaması yazılır. Metni src/data/toplumaFayda.ts dosyasından değiştirebilirsiniz.';

export const COMMUNITY_PROGRAMS: CommunityProgramItem[] = [
  {
    id: 'akran-nezaketi',
    title: 'Akran Nezaketi',
    badge: 'Karakter ve İletişim',
    shortDesc: 'Saygılı, empatik ve destekleyici iletişimi merkeze alan pozitif okul kültürü.',
    cardHighlights: ['Empati dili etkinlikleri', 'Akran desteği grupları', 'Rol yapma atölyeleri'],
    image: IMG_1,
    eyebrow: 'Topluma Fayda Hareketi · Akran Nezaketi',
    subtitle: 'Zorbalığa Karşı Pozitif Bir Adım',
    sections: [
      { heading: 'Neden Akran Nezaketi?', paragraphs: [FILLER] },
      {
        heading: 'Programın Önemi',
        bullets: ['Güvenli okul ortamı', 'Empati becerisi', 'Pozitif iletişim'],
      },
    ],
    comparison: {
      title: 'Nezaket Davranışları',
      positiveHeader: 'Nazik Davranış',
      negativeHeader: 'Kaçınılacak Davranış',
      rows: [
        { positive: 'Arkadaşını dinlemek', negative: 'Sözünü kesmek' },
        { positive: 'Yardım teklif etmek', negative: 'Görmezden gelmek' },
      ],
    },
  },
  {
    id: 'israf-etmeyin-hareketi',
    title: 'İsraf Etmeyin Hareketi',
    badge: 'Sürdürülebilirlik',
    shortDesc: 'Kaynakları verimli kullanma ve israfı önleme bilinci kazandıran program.',
    cardHighlights: ['Gıda israfını azaltma', 'Geri dönüşüm', 'Tasarruf kampanyaları'],
    image: IMG_2,
    eyebrow: 'Topluma Fayda Hareketi · Sürdürülebilirlik',
    subtitle: 'Bilinçli Tüketim, Sürdürülebilir Gelecek',
    sections: [{ heading: 'Programın Amacı', paragraphs: [FILLER] }],
  },
  {
    id: 'ogrenci-kulupleri',
    title: 'Öğrenci Kulüpleri',
    badge: 'Sosyal Gelişim',
    shortDesc: 'Her kademede öğrencilerin ilgi alanlarında gelişmesini sağlayan kulüp çalışmaları.',
    cardHighlights: ['Kademeye özel kulüpler', 'Öğrenci liderliği', 'Dönem sonu sergileri'],
    image: IMG_3,
    eyebrow: 'Topluma Fayda Hareketi · Öğrenci Kulüpleri',
    subtitle: 'İlgi Alanlarını Keşfeden Öğrenciler',
    sections: [{ heading: 'Kulüp Çalışmaları', paragraphs: [FILLER] }],
    clubStages: [
      {
        id: 'ilkokul',
        label: 'İlkokul',
        clubs: [
          { name: 'Doğa Kulübü', description: 'Doğayı gözlemleme ve koruma çalışmaları.' },
          { name: 'Okuma Kulübü', description: 'Kitap okuma ve paylaşma etkinlikleri.' },
        ],
      },
      {
        id: 'ortaokul',
        label: 'Ortaokul',
        clubs: [
          { name: 'Robotik Kulübü', description: 'Kodlama ve robot tasarım çalışmaları.' },
          { name: 'Drama Kulübü', description: 'Sahne ve ifade becerileri.' },
        ],
      },
      {
        id: 'lise',
        label: 'Lise',
        clubs: [
          { name: 'Münazara Kulübü', description: 'Argümantasyon ve hitabet çalışmaları.' },
          { name: 'Gönüllülük Kulübü', description: 'Sosyal sorumluluk projeleri.' },
        ],
      },
    ],
  },
  {
    id: 'veli-akademisi',
    title: 'Veli Akademisi',
    badge: 'Aile İş Birliği',
    shortDesc: 'Velilerin çocuk gelişimi ve iletişim konularında desteklendiği seminer programı.',
    cardHighlights: ['Uzman seminerleri', 'Aile atölyeleri', 'Soru-cevap oturumları'],
    image: IMG_1,
    eyebrow: 'Topluma Fayda Hareketi · Veli Akademisi',
    subtitle: 'Okul ve Aile El Ele',
    sections: [{ heading: 'Programın Amacı', paragraphs: [FILLER] }],
  },
  {
    id: 'anlamak-bag-kurmaktir',
    title: 'Anlamak Bağ Kurmaktır',
    badge: 'Empati',
    shortDesc: 'Farklı bakış açılarını anlamayı ve bağ kurmayı öğreten etkinlik serisi.',
    cardHighlights: ['Dinleme çalışmaları', 'Kuşaklar arası buluşmalar', 'Empati atölyeleri'],
    image: IMG_2,
    eyebrow: 'Topluma Fayda Hareketi · Empati',
    subtitle: 'Anlamak İçin Dinlemek',
    sections: [{ heading: 'Programın Amacı', paragraphs: [FILLER] }],
    closingQuote: 'Bu alana programın kapanış sözü yazılır.',
  },
  {
    id: 'toplum-oyp',
    title: 'Öğretmen Gelişim Programı',
    badge: 'Eğitimci Yetiştirme',
    shortDesc: 'Geleceğin öğretmenlerini okulumuzda yetiştiren gelişim programı.',
    cardHighlights: ['Mentör öğretmenler', 'Uygulamalı eğitim', 'Kariyer fırsatı'],
    image: IMG_3,
    eyebrow: 'Topluma Fayda Hareketi · Öğretmen Gelişimi',
    subtitle: 'Geleceğin Öğretmenleri',
    sections: [{ heading: 'Programın Amacı', paragraphs: [FILLER] }],
  },
];
