import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Phone,
  MapPin,
  Briefcase,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Camera,
  Play,
  Award,
  Building2,
  Globe,
  Globe2,
  BookOpen,
  HeartHandshake,
  Cpu,
  Users,
  CheckCircle2,
  Calendar,
  Menu,
  X,
  GraduationCap,
  Sparkles,
  MessageCircle,
  Mail,
  Clock,
  ShieldCheck,
  ExternalLink,
  Instagram,
  Youtube,
  Linkedin,
  Facebook,
  Laptop,
  ShoppingBag,
  Upload,
  FileText,
  Trash2,
  Search,
  Palette,
  Handshake,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import {
  APPROACH_PILLARS,
  HR_BRANCHES,
  HR_POSITIONS,
  type ApproachPillar,
  type Campus,
  type EducationStage,
  type NewsItem,
  type StatCounterItem,
} from './data/schoolData';
import {
  DEFAULT_CAMPUSES,
  DEFAULT_CORPORATE_ITEMS,
  DEFAULT_EDUCATION_MENU_ITEMS,
  DEFAULT_EDUCATION_STAGES,
  DEFAULT_HEADER_MENU_ITEMS,
  DEFAULT_HERO_SLIDES,
  DEFAULT_NEWS_ITEMS,
  DEFAULT_SITE_CONFIG,
  subscribeCmsData,
} from './lib/cmsService';
import { submitHrApplication } from './lib/hrService';
import {
  sanitizeHref,
  type CmsCampus,
  type CmsCorporateItem,
  type CmsEducationMenuItem,
  type CmsEducationStage,
  type CmsHeroSlide,
  type CmsNewsItem,
  type SiteConfig,
} from './types/cms';
import { CampusSite } from './components/CampusSite';
import SitePopup from './components/SitePopup';
import HeroSlider from './components/HeroSlider';
import ContactSection from './components/ContactSection';
import {
  PdfPreviewModal,
  useResolvedMediaUrl,
} from './components/CmsMedia';
import { getMediaIdFromUrl } from './lib/mediaService';
import {
  PROJECT_ITEMS,
  SCHOLARSHIP_ITEMS,
  type ProjectGalleryPhoto,
  type ProjectItem,
  type ProjectPastEdition,
  type ScholarshipItem,
} from './data/burslarAndProjeler';
import { NATIONAL_COMPETITION_ITEMS } from './data/ulusalYarismalar';
import {
  COMMUNITY_PROGRAMS,
  COMMUNITY_PROGRAM_INTRO,
  type CommunityProgramItem,
} from './data/toplumaFayda';
import {
  BRAND_COLORS,
  BRAND_GROUP_LOGOS,
  BRAND_GUIDELINE_RULES,
  BRAND_GUIDE_PDF_URL,
  BRAND_PALETTE_IMAGE_URL,
  CORPORATE_AGREEMENTS,
} from './data/kurumsalExtras';
import {
  type CorporateItem,
  type EducationMenuItem,
} from './data/corporateAndEducation';


const BUNDLED_ASSET_IMAGES = import.meta.glob('./assets/images/*', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const IMAGE_LOOKUP = Object.entries(BUNDLED_ASSET_IMAGES).reduce<Record<string, string>>(
  (acc, [relPath, assetUrl]) => {
    const filename = relPath.split('/').pop() || '';
    if (filename) {
      acc[filename] = assetUrl;
      acc[`/src/assets/images/${filename}`] = assetUrl;
      acc[`./assets/images/${filename}`] = assetUrl;
      acc[`/assets/images/${filename}`] = assetUrl;
    }
    return acc;
  },
  {}
);

function ResilientImage({
  src,
  fallbackSrc,
  alt,
  className,
  fallbackText,
  compact = false,
}: {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  fallbackText?: string;
  compact?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const cleanSrc = (src || '').trim();
  const cleanFallback = (fallbackSrc || '').trim();
  const isMediaAsset = Boolean(getMediaIdFromUrl(cleanSrc));
  const { resolvedUrl: mediaBlobUrl, loading: mediaLoading } = useResolvedMediaUrl(
    isMediaAsset ? cleanSrc : null
  );

  const resolvedSrc = useMemo(() => {
    if (!cleanSrc) {
      return cleanFallback ? (IMAGE_LOOKUP[cleanFallback] || cleanFallback) : '';
    }
    if (isMediaAsset) {
      if (mediaBlobUrl) return mediaBlobUrl;
      return cleanFallback ? (IMAGE_LOOKUP[cleanFallback] || cleanFallback) : '';
    }

    // If points to legacy non-existent ./assets/image/... path, fallback immediately
    if (cleanSrc.startsWith('./assets/image/')) {
      return cleanFallback ? (IMAGE_LOOKUP[cleanFallback] || cleanFallback) : '';
    }

    if (IMAGE_LOOKUP[cleanSrc]) return IMAGE_LOOKUP[cleanSrc];

    // Normalize ./assets/ to /assets/
    if (cleanSrc.startsWith('./assets/')) {
      const normalized = cleanSrc.replace(/^\.\/assets\//, '/assets/');
      return IMAGE_LOOKUP[normalized] || normalized;
    }

    return cleanSrc;
  }, [cleanSrc, cleanFallback, isMediaAsset, mediaBlobUrl]);

  useEffect(() => {
    setFailed(false);
  }, [resolvedSrc]);

  if (isMediaAsset && mediaLoading) {
    return (
      <div
        className={`bg-[#F1F3F5] animate-pulse ${className || ''}`}
        role="img"
        aria-label={alt}
      />
    );
  }

  if (!resolvedSrc || failed) {
    if (compact) {
      const initials = (fallbackText || alt)
        .replace(/^(Dr\.|Prof\.|Doç\.)\s+/i, '')
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() || '')
        .join('');
      return (
        <div
          className={`flex items-center justify-center bg-[#DA2128]/10 text-[#DA2128] font-extrabold text-sm ${className || ''}`}
          role="img"
          aria-label={alt}
        >
          {initials || <GraduationCap className="w-5 h-5" />}
        </div>
      );
    }

    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F8F9FA] via-[#E9ECEF] to-[#DEE2E6] text-[#495057] p-6 text-center ${className || ''}`}
        role="img"
        aria-label={alt}
      >
        <GraduationCap className="w-8 h-8 text-[#DA2128]/70 mb-2" />
        <span className="text-xs font-semibold text-[#495057] max-w-[20ch] leading-snug">
          {fallbackText || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

function ScrollReveal({
  children,
  delayMs = 0,
  className = '',
}: {
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`transition-all duration-700 ease-out will-change-transform ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      } ${className}`}
    >
      {children}
    </div>
  );
}

function AnimatedCounter({
  item,
  delayMs = 0,
}: {
  item: StatCounterItem;
  delayMs?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setCount(item.target);
      setStarted(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setStarted(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [item.target]);

  useEffect(() => {
    if (!started) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setCount(item.target);
      return;
    }

    let rafId = 0;
    const duration = 1500;
    let startTime: number | null = null;

    const step = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * item.target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    const timer = window.setTimeout(() => {
      rafId = requestAnimationFrame(step);
    }, delayMs);

    return () => {
      window.clearTimeout(timer);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [started, item.target, delayMs]);

  const formattedValue = item.useGrouping
    ? count.toLocaleString('tr-TR')
    : String(count);

  function renderStatIcon() {
    switch (item.iconKey) {
      case 'award':
        return <Award className="w-6 h-6 text-[#DA2128]" />;
      case 'building':
        return <Building2 className="w-6 h-6 text-[#DA2128]" />;
      case 'users':
        return <Users className="w-6 h-6 text-[#DA2128]" />;
      case 'graduation':
        return <GraduationCap className="w-6 h-6 text-[#DA2128]" />;
    }
  }

  return (
    <div
      ref={ref}
      className="group bg-white rounded-2xl p-6 border border-[#E9ECEF] shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex items-start gap-4"
    >
      <div className="w-12 h-12 rounded-xl bg-[#DA2128]/10 group-hover:bg-[#DA2128]/15 transition-colors flex items-center justify-center shrink-0">
        {renderStatIcon()}
      </div>
      <div>
        <div className="text-2xl sm:text-3xl font-extrabold text-[#DA2128] leading-none tabular-nums">
          {item.prefix || ''}
          {formattedValue}
          {item.suffix || ''}
        </div>
        <h2 className="text-sm font-bold text-[#212529] mt-1.5 leading-snug">
          {item.label}
        </h2>
        <p className="text-xs text-[#495057]/85 mt-1 leading-relaxed">{item.description}</p>
      </div>
    </div>
  );
}

function renderPillarIcon(iconKey: ApproachPillar['iconKey']) {
  switch (iconKey) {
    case 'award':
      return <Award className="w-5 h-5" />;
    case 'heart':
      return <HeartHandshake className="w-5 h-5" />;
    case 'globe':
      return <Globe2 className="w-5 h-5" />;
    case 'cpu':
      return <Cpu className="w-5 h-5" />;
    case 'users':
      return <Users className="w-5 h-5" />;
  }
}

function getCampusIdFromUrl(): string | null {
  if (typeof window === 'undefined') return null;
  const pathMatch = window.location.pathname.match(/^\/kampus\/([a-zA-Z0-9_-]+)\/?$/);
  if (pathMatch && pathMatch[1]) {
    return pathMatch[1];
  }
  const params = new URLSearchParams(window.location.search);
  const qCampus = params.get('kampus');
  return qCampus && /^[a-zA-Z0-9_-]+$/.test(qCampus) ? qCampus : null;
}

export default function App() {
  const [routeCampusId, setRouteCampusId] = useState<string | null>(() => getCampusIdFromUrl());
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);
  const [allHeroSlides, setAllHeroSlides] = useState<CmsHeroSlide[]>(DEFAULT_HERO_SLIDES);
  const [allCampuses, setAllCampuses] = useState<CmsCampus[]>(DEFAULT_CAMPUSES);
  const [allNewsItems, setAllNewsItems] = useState<CmsNewsItem[]>(DEFAULT_NEWS_ITEMS);
  const [educationStages, setEducationStages] = useState<CmsEducationStage[]>(
    DEFAULT_EDUCATION_STAGES
  );
  const [allCorporateItems, setAllCorporateItems] =
    useState<CmsCorporateItem[]>(DEFAULT_CORPORATE_ITEMS);
  const [allEducationMenuItems, setAllEducationMenuItems] =
    useState<CmsEducationMenuItem[]>(DEFAULT_EDUCATION_MENU_ITEMS);

  const [scrolled, setScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileCorporateOpen, setMobileCorporateOpen] = useState(false);
  const [desktopCorporateOpen, setDesktopCorporateOpen] = useState(false);
  const [mobileEducationOpen, setMobileEducationOpen] = useState(false);
  const [desktopEducationOpen, setDesktopEducationOpen] = useState(false);
  const [mobileScholarshipsOpen, setMobileScholarshipsOpen] = useState(false);
  const [desktopScholarshipsOpen, setDesktopScholarshipsOpen] = useState(false);
  const [mobileProjectsOpen, setMobileProjectsOpen] = useState(false);
  const [desktopProjectsOpen, setDesktopProjectsOpen] = useState(false);
  const [mobileCompetitionsOpen, setMobileCompetitionsOpen] = useState(false);
  const [desktopCompetitionsOpen, setDesktopCompetitionsOpen] = useState(false);
  const [mobileGundemOpen, setMobileGundemOpen] = useState(false);
  const [desktopGundemOpen, setDesktopGundemOpen] = useState(false);
  const [selectedCorporateModal, setSelectedCorporateModal] = useState<CorporateItem | null>(null);
  const activeBrandGuidePdfRaw =
    selectedCorporateModal?.id === 'kurumsal-kimlik-klavuzu'
      ? selectedCorporateModal.brandGuidePdfUrl || BRAND_GUIDE_PDF_URL
      : null;
  const { resolvedUrl: resolvedBrandGuidePdfUrl } = useResolvedMediaUrl(
    activeBrandGuidePdfRaw && getMediaIdFromUrl(activeBrandGuidePdfRaw)
      ? activeBrandGuidePdfRaw
      : null
  );
  const brandGuidePdfHref =
    resolvedBrandGuidePdfUrl || activeBrandGuidePdfRaw || BRAND_GUIDE_PDF_URL;
  const [selectedEducationModal, setSelectedEducationModal] = useState<EducationMenuItem | null>(null);
  const [selectedScholarshipModal, setSelectedScholarshipModal] = useState<ScholarshipItem | null>(
    null
  );
  const [selectedProjectModal, setSelectedProjectModal] = useState<ProjectItem | null>(null);
  const [selectedPastEdition, setSelectedPastEdition] = useState<ProjectPastEdition | null>(null);
  const [selectedCommunityModal, setSelectedCommunityModal] =
    useState<CommunityProgramItem | null>(null);
  const [clubStageTab, setClubStageTab] = useState<'ilkokul' | 'ortaokul' | 'lise'>(
    'ilkokul'
  );
  const [projectSubTab, setProjectSubTab] = useState<'detay' | 'galeri' | 'arsiv'>('detay');
  const [pastSubTab, setPastSubTab] = useState<'rapor' | 'galeri'>('rapor');
  const [lightboxPhoto, setLightboxPhoto] = useState<ProjectGalleryPhoto | null>(null);
  const [rehberlikSubTab, setRehberlikSubTab] = useState<string>('anaokulu-rehberlik');
  const [bhvForm, setBhvForm] = useState({
    studentName: '',
    parentName: '',
    studentPhone: '',
    parentPhone: '',
    campus: 'Merkez Kampüs',
    scholarshipType: 'Akademik Başarı',
    kvkk: true,
  });
  const [bhvFileName, setBhvFileName] = useState<string | null>(null);
  const [bhvSubmitted, setBhvSubmitted] = useState(false);
  const [aboutSubTab, setAboutSubTab] = useState<
    'tumu' | 'mefkure' | 'bizkimiz' | 'kulupler' | 'tarihce'
  >('tumu');


  // News Carousel State
  const [newsIndex, setNewsIndex] = useState(0);
  const [newsPaused, setNewsPaused] = useState(false);
  const [newsDragOffset, setNewsDragOffset] = useState(0);
  const newsDragStartXRef = useRef<number | null>(null);
  const newsDraggingRef = useRef(false);
  const newsWasDraggedRef = useRef(false);
  const [cardsPerView, setCardsPerView] = useState(3);

  // Tabs & Campus Filter
  const [activePillarId, setActivePillarId] = useState<string>(APPROACH_PILLARS[0].id);
  const [selectedCity, setSelectedCity] = useState<string>('Tümü');

  // Modals
  const [hrModalOpen, setHrModalOpen] = useState(false);
  const [selectedStageModal, setSelectedStageModal] = useState<EducationStage | null>(null);
  const [selectedNewsModal, setSelectedNewsModal] = useState<NewsItem | null>(null);
  const [selectedCampusModal, setSelectedCampusModal] = useState<Campus | null>(null);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [previewPdf, setPreviewPdf] = useState<{ url: string; title?: string } | null>(null);
  const [infoNotice, setInfoNotice] = useState<string | null>(null);
  const [agreementSearch, setAgreementSearch] = useState('');
  const [agreementCategory, setAgreementCategory] = useState<
    'Tümü' | 'Kurumsal Firma' | 'Sendika & STK' | 'Kamu & Üniversite' | 'Finans'
  >('Tümü');

  // HR Application Modal Form
  const [hrForm, setHrForm] = useState({
    fullName: '',
    birthOrTc: '',
    phone: '',
    email: '',
    position: HR_POSITIONS[0],
    branch: HR_BRANCHES[0],
    campus: 'Merkez Kampüs',
    coverLetter: '',
    kvkk: true,
  });
  const [hrFile, setHrFile] = useState<{ name: string; sizeLabel: string; file: File } | null>(
    null
  );
  const [hrDragOver, setHrDragOver] = useState(false);
  const [hrSubmitting, setHrSubmitting] = useState(false);
  const [hrError, setHrError] = useState<string | null>(null);
  const [hrResultEmailed, setHrResultEmailed] = useState(false);
  const [hrSubmitted, setHrSubmitted] = useState(false);

  // Scroll listeners
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);
      setShowScrollTop(y > 380);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Responsive cardsPerView for News Slider
  useEffect(() => {
    const updateCardsPerView = () => {
      if (window.innerWidth < 768) {
        setCardsPerView(1);
      } else if (window.innerWidth < 1024) {
        setCardsPerView(2);
      } else {
        setCardsPerView(3);
      }
    };
    updateCardsPerView();
    window.addEventListener('resize', updateCardsPerView);
    return () => window.removeEventListener('resize', updateCardsPerView);
  }, []);

  // Static content subscription (selected per route)
  useEffect(() => {
    const mode = routeCampusId ? 'campus' : 'full';
    const unsubCms = subscribeCmsData(
      {
        onSiteConfig: setSiteConfig,
        onHeroSlides: setAllHeroSlides,
        onCampuses: setAllCampuses,
        onNewsItems: setAllNewsItems,
        onEducationStages: setEducationStages,
        onCorporateItems: setAllCorporateItems,
        onEducationMenuItems: setAllEducationMenuItems,
      },
      { mode }
    );
    return () => {
      unsubCms();
    };
  }, [routeCampusId]);

  useEffect(() => {
    const handlePopState = () => {
      setRouteCampusId(getCampusIdFromUrl());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateToCampus = (campusId: string) => {
    setSelectedCampusModal(null);
    window.history.pushState(null, '', `?kampus=${campusId}`);
    setRouteCampusId(campusId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToHome = () => {
    window.history.pushState(null, '', window.location.pathname);
    setRouteCampusId(null);
    document.title = 'Okul Adı | Bütüncül Eğitim Modeli';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeHeroSlides = useMemo(() => {
    const active = allHeroSlides.filter((s) => s.isActive);
    return active.length > 0 ? active : allHeroSlides;
  }, [allHeroSlides]);

const activeCampuses = useMemo(() => {
  const fromConfig = allCampuses.filter((c) => c.isActive);
  const configIds = new Set(fromConfig.map((c) => c.id));

  // Varsayılan kampüslerle başla
  const merged = [
    ...DEFAULT_CAMPUSES,
    ...fromConfig.filter((c) => !configIds.has(c.id)),
  ];

  return merged;
}, [allCampuses]);

  const activeNewsItems = useMemo(
    () => allNewsItems.filter((n) => n.isActive),
    [allNewsItems]
  );

  const activeCorporateItems = useMemo(
    () => allCorporateItems.filter((item) => item.isActive && item.id !== 'ogretmenlerimiz'),
    [allCorporateItems]
  );

  const activeEducationMenuItems = useMemo(
    () => allEducationMenuItems.filter((item) => item.isActive),
    [allEducationMenuItems]
  );

  const headerMenuItems = useMemo(
    () =>
      (siteConfig.headerMenuItems || DEFAULT_HEADER_MENU_ITEMS)
        .filter((item) => item.isActive)
        .sort((a, b) => a.order - b.order),
    [siteConfig.headerMenuItems]
  );

  useEffect(() => {
    if (selectedCorporateModal) {
      const updated = allCorporateItems.find((item) => item.id === selectedCorporateModal.id);
      if (updated && updated !== selectedCorporateModal) {
        setSelectedCorporateModal(updated);
      }
    }
  }, [allCorporateItems, selectedCorporateModal]);

  useEffect(() => {
    if (selectedEducationModal) {
      const updated = allEducationMenuItems.find((item) => item.id === selectedEducationModal.id);
      if (updated && updated !== selectedEducationModal) {
        setSelectedEducationModal(updated);
      }
    }
  }, [allEducationMenuItems, selectedEducationModal]);


  const handleNewsPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (maxNewsIndex <= 0) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    newsDragStartXRef.current = e.clientX;
    newsDraggingRef.current = true;
    newsWasDraggedRef.current = false;
    setNewsPaused(true);
  };

  const handleNewsPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!newsDraggingRef.current || newsDragStartXRef.current === null) return;
    const delta = e.clientX - newsDragStartXRef.current;
    if (Math.abs(delta) > 8) {
      newsWasDraggedRef.current = true;
      if (!e.currentTarget.hasPointerCapture?.(e.pointerId)) {
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // ignore
        }
      }
    }
    setNewsDragOffset(Math.max(-160, Math.min(160, delta)));
  };

  const handleNewsPointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!newsDraggingRef.current) return;
    newsDraggingRef.current = false;
    const delta =
      newsDragStartXRef.current !== null ? e.clientX - newsDragStartXRef.current : newsDragOffset;
    newsDragStartXRef.current = null;
    setNewsDragOffset(0);
    setNewsPaused(false);
    try {
      if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // ignore
    }
    if (Math.abs(delta) > 45 && maxNewsIndex > 0) {
      setNewsIndex((prev) => {
        if (delta < 0) return prev >= maxNewsIndex ? 0 : prev + 1;
        return prev <= 0 ? maxNewsIndex : prev - 1;
      });
    }
    if (Math.abs(delta) <= 8) {
      newsWasDraggedRef.current = false;
    } else {
      window.setTimeout(() => {
        newsWasDraggedRef.current = false;
      }, 60);
    }
  };

  const dynamicCities = useMemo(
    () => ['Tümü', ...Array.from(new Set(activeCampuses.map((c) => c.city)))],
    [activeCampuses]
  );


  useEffect(() => {
    if (selectedCity !== 'Tümü' && !dynamicCities.includes(selectedCity)) {
      setSelectedCity('Tümü');
    }
  }, [dynamicCities, selectedCity]);


  // News Carousel Max Index & Auto-Play
  const maxNewsIndex = Math.max(0, activeNewsItems.length - cardsPerView);

  useEffect(() => {
    setNewsIndex((prev) => Math.min(prev, maxNewsIndex));
  }, [maxNewsIndex]);

  useEffect(() => {
    if (newsPaused || maxNewsIndex === 0) return;
    const timer = window.setInterval(() => {
      setNewsIndex((prev) => (prev >= maxNewsIndex ? 0 : prev + 1));
    }, 5500);
    return () => window.clearInterval(timer);
  }, [newsPaused, maxNewsIndex]);

  // Escape key closes modals
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxPhoto) {
          setLightboxPhoto(null);
          return;
        }
        setHrModalOpen(false);
        setSelectedCorporateModal(null);
        setSelectedEducationModal(null);
        setSelectedScholarshipModal(null);
        setSelectedProjectModal(null);
        setSelectedPastEdition(null);
        setSelectedCommunityModal(null);
        setSelectedStageModal(null);
        setSelectedNewsModal(null);
        setSelectedCampusModal(null);
        setVideoModalOpen(false);
        setPreviewPdf(null);
        setInfoNotice(null);
        setDesktopCorporateOpen(false);
        setDesktopEducationOpen(false);
        setDesktopScholarshipsOpen(false);
        setDesktopProjectsOpen(false);
        setDesktopCompetitionsOpen(false);
        setDesktopGundemOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxPhoto]);

  useEffect(() => {
    setAboutSubTab('tumu');
    setAgreementSearch('');
    setAgreementCategory('Tümü');
  }, [selectedCorporateModal]);

  useEffect(() => {
    setRehberlikSubTab('anaokulu-rehberlik');
  }, [selectedEducationModal]);

  useEffect(() => {
    setBhvSubmitted(false);
    setBhvFileName(null);
  }, [selectedScholarshipModal]);

  useEffect(() => {
    setSelectedPastEdition(null);
    setProjectSubTab('detay');
    setPastSubTab('rapor');
    setLightboxPhoto(null);
  }, [selectedProjectModal]);

  useEffect(() => {
    setPastSubTab('rapor');
    setLightboxPhoto(null);
  }, [selectedPastEdition]);

  useEffect(() => {
    setClubStageTab('ilkokul');
  }, [selectedCommunityModal]);

  const openHrModal = () => {
    setHrSubmitted(false);
    setHrError(null);
    setHrResultEmailed(false);
    setHrModalOpen(true);
  };

  const handleHrFileSelect = (file: File | undefined) => {
    if (!file) return;
    if (file.size > 4_500_000) {
      setHrError('CV dosyası en fazla 4.5 MB olabilir. Lütfen daha küçük boyutlu bir dosya seçiniz.');
      return;
    }
    setHrError(null);
    const sizeKb = Math.max(1, Math.round(file.size / 1024));
    const sizeLabel =
      sizeKb >= 1024 ? `${(sizeKb / 1024).toFixed(1)} MB` : `${sizeKb} KB`;
    setHrFile({ name: file.name, sizeLabel, file });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activePillar =
    APPROACH_PILLARS.find((p) => p.id === activePillarId) || APPROACH_PILLARS[0];

  const filteredCampuses =
    selectedCity === 'Tümü'
      ? activeCampuses
      : activeCampuses.filter((campus) => campus.city === selectedCity);

  const routedCampus = routeCampusId
    ? activeCampuses.find((c) => c.id === routeCampusId) ||
      allCampuses.find((c) => c.id === routeCampusId) ||
      null
    : null;

  if (routedCampus) {
    return (
      <>
        <CampusSite
          campus={routedCampus}
          allCampuses={activeCampuses}
          siteConfig={siteConfig}
          corporateItems={allCorporateItems}
          onNavigateHome={navigateToHome}
          onSelectCampusRoute={navigateToCampus}
        />
        <SitePopup place="campus" />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#495057]">
      {/* 1. ÜST BİLGİ ÇUBUĞU (TOP BAR) */}
      <div className="bg-[#495057] text-white/95 text-xs border-b border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 min-h-10 py-1.5 flex flex-wrap items-center justify-between gap-3">
          {/* Sol: Telefon & Kurumsal E-posta */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 whitespace-nowrap">
            <a
              href={siteConfig.callCenterHref}
              className="flex items-center gap-1.5 font-bold text-white hover:text-[#FFD6D8] transition-colors tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-[#FF6B70]" />
              <span>{siteConfig.callCenterDisplay}</span>
            </a>
            <span className="hidden sm:inline-block w-px h-3.5 bg-white/20" aria-hidden="true" />
            <a
              href={siteConfig.contactEmailHref}
              className="flex items-center gap-1.5 font-semibold text-white/95 hover:text-[#FFD6D8] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#FF6B70]" />
              <span>{siteConfig.contactEmail}</span>
            </a>
          </div>

          {/* Sağ: İK / Kariyer, Dijital Platform, Okul Mağazası */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            {siteConfig.topBarShowHr !== false && (
              <button
                type="button"
                onClick={openHrModal}
                className="inline-flex items-center gap-1.5 text-white/90 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                <Briefcase className="w-3.5 h-3.5 text-white/75" />
                <span>{siteConfig.topBarHrLabel || 'İK / Kariyer'}</span>
              </button>
            )}
            {siteConfig.topBarShowDijital !== false && (
              <a
                href={siteConfig.digitalUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#DA2128] hover:bg-[#B0171D] text-white font-bold transition-colors whitespace-nowrap shadow-sm"
              >
                <Laptop className="w-3.5 h-3.5" />
                <span>{siteConfig.topBarDijitalLabel || 'Dijital Platform'}</span>
              </a>
            )}
            {siteConfig.topBarShowStore !== false && (
              <a
                href={siteConfig.storeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-white/90 hover:text-[#FFD6D8] font-semibold transition-colors whitespace-nowrap"
              >
                <ShoppingBag className="w-3.5 h-3.5 text-[#FF6B70]" />
                <span>{siteConfig.topBarStoreLabel || 'Okul Mağazası'}</span>
              </a>
            )}
          </div>
        </div>
      </div>

      {/* STICKY ANA MENÜ */}
      <header
        className={`sticky top-0 z-40 transition-all duration-200 border-b border-[#E9ECEF] ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md'
            : 'bg-white/92 backdrop-blur-md'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-18 lg:h-20 flex items-center justify-between gap-3">
          {/* Sol: Kurumsal Logo */}
          <a href="#" className="flex items-center gap-2.5 group shrink-0 whitespace-nowrap">
            <ResilientImage
              src={siteConfig.headerLogoUrl || '/src/assets/images/logo.svg'}
              fallbackSrc="/src/assets/images/logo.svg"
              alt={siteConfig.brandTitle || 'Okul Adı'}
              className="h-10 sm:h-12 w-auto object-contain"
              compact
            />
          </a>

          {/* Orta: Dinamik CMS Navigasyon */}
          <nav className="hidden xl:flex items-center gap-3.5 2xl:gap-5 text-[13.5px] 2xl:text-[14.5px] font-semibold text-[#495057]">
            {headerMenuItems.map((menuItem) => {
              if (menuItem.type === 'scroll') {
                return (
                  <a
                    key={menuItem.id}
                    href={sanitizeHref(menuItem.href, '#')}
                    className="hover:text-[#DA2128] transition-colors py-2 whitespace-nowrap shrink-0"
                  >
                    {menuItem.label}
                  </a>
                );
              }
              if (menuItem.type === 'external') {
                return (
                  <a
                    key={menuItem.id}
                    href={sanitizeHref(menuItem.href, '#')}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#DA2128] transition-colors py-2 whitespace-nowrap shrink-0 inline-flex items-center gap-1"
                  >
                    <span>{menuItem.label}</span>
                  </a>
                );
              }
              if (menuItem.type === 'modal_hr') {
                return (
                  <button
                    key={menuItem.id}
                    type="button"
                    onClick={openHrModal}
                    className="hover:text-[#DA2128] transition-colors py-2 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {menuItem.label}
                  </button>
                );
              }
              if (menuItem.type === 'corporate_dropdown') {
                return (
                  <div
                    key={menuItem.id}
                    className="relative"
                    onMouseEnter={() => setDesktopCorporateOpen(true)}
                    onMouseLeave={() => setDesktopCorporateOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setDesktopCorporateOpen((v) => !v)}
                      className="flex items-center gap-1 hover:text-[#DA2128] transition-colors py-2 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>{menuItem.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          desktopCorporateOpen ? 'rotate-180 text-[#DA2128]' : ''
                        }`}
                      />
                    </button>
                    {desktopCorporateOpen && (
                      <div className="absolute left-0 top-full pt-2 w-72 z-50">
                        <div className="bg-white rounded-2xl shadow-xl border border-[#E9ECEF] p-2 max-h-[75vh] overflow-y-auto">
                          {activeCorporateItems.map((item) => (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => {
                                setDesktopCorporateOpen(false);
                                setSelectedCorporateModal(item);
                              }}
                              className="w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-[#F8F9FA] flex items-center justify-between group transition-colors cursor-pointer"
                            >
                              <div>
                                <div className="text-sm font-bold text-[#212529] group-hover:text-[#DA2128]">
                                  {item.title}
                                </div>
                                <div className="text-xs text-[#495057]/80">{item.subtitle}</div>
                              </div>
                              <ArrowRight className="w-4 h-4 text-[#DA2128] opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all shrink-0" />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }
              if (menuItem.type === 'education_dropdown') {
                return (
                  <div
                    key={menuItem.id}
                    className="relative"
                    onMouseEnter={() => setDesktopEducationOpen(true)}
                    onMouseLeave={() => setDesktopEducationOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setDesktopEducationOpen((v) => !v)}
                      className="flex items-center gap-1 hover:text-[#DA2128] transition-colors py-2 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>{menuItem.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          desktopEducationOpen ? 'rotate-180 text-[#DA2128]' : ''
                        }`}
                      />
                    </button>
                    {desktopEducationOpen && (
                      <div className="absolute left-0 top-full pt-2 w-80 z-50">
                        <div className="bg-white rounded-2xl shadow-xl border border-[#E9ECEF] p-2 max-h-[75vh] overflow-y-auto">
                          {activeEducationMenuItems.map((item) => (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => {
                                setDesktopEducationOpen(false);
                                setSelectedEducationModal(item);
                              }}
                              className="w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-[#F8F9FA] flex items-center justify-between gap-2 group transition-colors cursor-pointer"
                            >
                              <div>
                                <div className="text-sm font-bold text-[#212529] group-hover:text-[#DA2128] leading-snug">
                                  {item.label}
                                </div>
                                <div className="text-xs text-[#495057]/80 mt-0.5">{item.subtitle}</div>
                              </div>
                              <ArrowRight className="w-4 h-4 text-[#DA2128] opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all shrink-0" />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }
              if (menuItem.type === 'scholarships_dropdown') {
                return (
                  <div
                    key={menuItem.id}
                    className="relative"
                    onMouseEnter={() => setDesktopScholarshipsOpen(true)}
                    onMouseLeave={() => setDesktopScholarshipsOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setDesktopScholarshipsOpen((v) => !v)}
                      className="flex items-center gap-1 hover:text-[#DA2128] transition-colors py-2 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>{menuItem.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          desktopScholarshipsOpen ? 'rotate-180 text-[#DA2128]' : ''
                        }`}
                      />
                    </button>
                    {desktopScholarshipsOpen && (
                      <div className="absolute left-0 top-full pt-2 w-80 z-50">
                        <div className="bg-white rounded-2xl shadow-xl border border-[#E9ECEF] p-2">
                          {SCHOLARSHIP_ITEMS.map((item) => (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => {
                                setDesktopScholarshipsOpen(false);
                                setSelectedScholarshipModal(item);
                              }}
                              className="w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-[#F8F9FA] flex items-center justify-between gap-2 group transition-colors cursor-pointer"
                            >
                              <div>
                                <div className="text-sm font-bold text-[#212529] group-hover:text-[#DA2128] leading-snug">
                                  {item.title}
                                </div>
                                <div className="text-xs text-[#495057]/80 mt-0.5">{item.subtitle}</div>
                              </div>
                              <ArrowRight className="w-4 h-4 text-[#DA2128] opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all shrink-0" />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }
              if (menuItem.type === 'projects_dropdown') {
                return (
                  <div
                    key={menuItem.id}
                    className="relative"
                    onMouseEnter={() => setDesktopProjectsOpen(true)}
                    onMouseLeave={() => setDesktopProjectsOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setDesktopProjectsOpen((v) => !v)}
                      className="flex items-center gap-1 hover:text-[#DA2128] transition-colors py-2 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>{menuItem.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          desktopProjectsOpen ? 'rotate-180 text-[#DA2128]' : ''
                        }`}
                      />
                    </button>
                    {desktopProjectsOpen && (
                      <div className="absolute left-0 top-full pt-2 w-80 z-50">
                        <div className="bg-white rounded-2xl shadow-xl border border-[#E9ECEF] p-2">
                          {PROJECT_ITEMS.map((item) => (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => {
                                setDesktopProjectsOpen(false);
                                setSelectedProjectModal(item);
                              }}
                              className="w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-[#F8F9FA] flex items-center justify-between gap-2 group transition-colors cursor-pointer"
                            >
                              <div>
                                <div className="text-sm font-bold text-[#212529] group-hover:text-[#DA2128] leading-snug">
                                  {item.label}
                                </div>
                                <div className="text-xs text-[#495057]/80 mt-0.5">{item.subtitle}</div>
                              </div>
                              <ArrowRight className="w-4 h-4 text-[#DA2128] opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all shrink-0" />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }
              if (menuItem.type === 'competitions_dropdown') {
                return (
                  <div
                    key={menuItem.id}
                    className="relative"
                    onMouseEnter={() => setDesktopCompetitionsOpen(true)}
                    onMouseLeave={() => setDesktopCompetitionsOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setDesktopCompetitionsOpen((v) => !v)}
                      className="flex items-center gap-1 hover:text-[#DA2128] transition-colors py-2 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>{menuItem.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          desktopCompetitionsOpen ? 'rotate-180 text-[#DA2128]' : ''
                        }`}
                      />
                    </button>
                    {desktopCompetitionsOpen && (
                      <div className="absolute right-0 top-full pt-2 w-84 z-50">
                        <div className="bg-white rounded-2xl shadow-xl border border-[#E9ECEF] p-2">
                          {NATIONAL_COMPETITION_ITEMS.map((item) => (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => {
                                setDesktopCompetitionsOpen(false);
                                setSelectedProjectModal(item);
                              }}
                              className="w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-[#F8F9FA] flex items-center justify-between gap-2 group transition-colors cursor-pointer"
                            >
                              <div>
                                <div className="text-sm font-bold text-[#212529] group-hover:text-[#DA2128] leading-snug">
                                  {item.label}
                                </div>
                                <div className="text-xs text-[#495057]/80 mt-0.5">{item.subtitle}</div>
                              </div>
                              <ArrowRight className="w-4 h-4 text-[#DA2128] opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all shrink-0" />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }
              if (menuItem.type === 'gundem_dropdown') {
                return (
                  <div
                    key={menuItem.id}
                    className="relative"
                    onMouseEnter={() => setDesktopGundemOpen(true)}
                    onMouseLeave={() => setDesktopGundemOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setDesktopGundemOpen((v) => !v)}
                      className="flex items-center gap-1 hover:text-[#DA2128] transition-colors py-2 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>{menuItem.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          desktopGundemOpen ? 'rotate-180 text-[#DA2128]' : ''
                        }`}
                      />
                    </button>
                    {desktopGundemOpen && (
                      <div className="absolute right-0 top-full pt-2 w-72 z-50">
                        <div className="bg-white rounded-2xl shadow-xl border border-[#E9ECEF] p-2">
                          <a
                            href="#haberler"
                            onClick={() => setDesktopGundemOpen(false)}
                            className="w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-[#F8F9FA] flex items-center justify-between gap-2 group transition-colors"
                          >
                            <div>
                              <div className="text-sm font-bold text-[#212529] group-hover:text-[#DA2128]">
                                Haberler
                              </div>
                              <div className="text-xs text-[#495057]/80">
                                Okulumuzdan güncel haberler ve başarı hikayeleri
                              </div>
                            </div>
                            <ArrowRight className="w-4 h-4 text-[#DA2128] opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all shrink-0" />
                          </a>
                          <a
                            href="#haberler"
                            onClick={() => {
                              setDesktopGundemOpen(false);
                              setNewsIndex(0);
                            }}
                            className="w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-[#F8F9FA] flex items-center justify-between gap-2 group transition-colors"
                          >
                            <div>
                              <div className="text-sm font-bold text-[#212529] group-hover:text-[#DA2128]">
                                Duyurular & Etkinlikler
                              </div>
                              <div className="text-xs text-[#495057]/80">
                                Bursluluk, zirve ve akademik dönem duyuruları
                              </div>
                            </div>
                            <ArrowRight className="w-4 h-4 text-[#DA2128] opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all shrink-0" />
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }
              return null;
            })}
          </nav>

          {/* Sağ: Dönüşüm Butonları */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            {siteConfig.headerShowBursluluk !== false && (
              <a
                href={siteConfig.burslulukUrl}
                target="_blank"
                rel="noreferrer"
                className="px-3.5 2xl:px-4 py-2.5 rounded-xl text-[13px] 2xl:text-sm font-semibold text-[#495057] bg-[#F8F9FA] hover:bg-[#E9ECEF] border border-[#E9ECEF] transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5"
              >
                <span>{siteConfig.headerBurslulukLabel || 'Bursluluk Sınavı'}</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#DA2128]" />
              </a>
            )}
            {siteConfig.headerShowBilgiAl !== false && (
              <a
                href={siteConfig.bilgiAlUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 2xl:px-5 py-2.5 rounded-xl text-[13px] 2xl:text-sm font-bold text-white bg-[#DA2128] hover:bg-[#B0171D] shadow-sm transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <span>{siteConfig.headerBilgiAlLabel || 'Ön Kayıt / Bilgi Al'}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            )}
          </div>

          {/* Mobil Menü Butonu */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="xl:hidden p-2.5 rounded-xl border border-[#E9ECEF] text-[#212529] hover:bg-[#F8F9FA] cursor-pointer"
            aria-label="Menüyü Aç veya Kapat"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobil Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-white border-t border-[#E9ECEF] px-4 py-5 space-y-3 shadow-lg max-h-[80vh] overflow-y-auto">
            {headerMenuItems.map((menuItem) => {
              if (menuItem.type === 'scroll') {
                return (
                  <a
                    key={menuItem.id}
                    href={sanitizeHref(menuItem.href, '#')}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 text-base font-semibold text-[#212529]"
                  >
                    {menuItem.label}
                  </a>
                );
              }
              if (menuItem.type === 'external') {
                return (
                  <a
                    key={menuItem.id}
                    href={sanitizeHref(menuItem.href, '#')}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between py-2 text-base font-semibold text-[#212529]"
                  >
                    <span>{menuItem.label}</span>
                    <ExternalLink className="w-4 h-4 text-[#DA2128]" />
                  </a>
                );
              }
              if (menuItem.type === 'modal_hr') {
                return (
                  <button
                    key={menuItem.id}
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      openHrModal();
                    }}
                    className="block w-full text-left py-2 text-base font-semibold text-[#212529] cursor-pointer"
                  >
                    {menuItem.label}
                  </button>
                );
              }
              if (menuItem.type === 'corporate_dropdown') {
                return (
                  <div key={menuItem.id}>
                    <button
                      type="button"
                      onClick={() => setMobileCorporateOpen((v) => !v)}
                      className="w-full flex items-center justify-between py-2 text-base font-semibold text-[#212529] cursor-pointer"
                    >
                      <span>{menuItem.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          mobileCorporateOpen ? 'rotate-180 text-[#DA2128]' : ''
                        }`}
                      />
                    </button>
                    {mobileCorporateOpen && (
                      <div className="pl-3 space-y-1.5 mt-1 border-t border-[#E9ECEF] pt-2">
                        {activeCorporateItems.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              setMobileMenuOpen(false);
                              setSelectedCorporateModal(item);
                            }}
                            className="block w-full text-left py-1.5 text-sm font-medium text-[#495057] hover:text-[#DA2128] cursor-pointer"
                          >
                            {item.title}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }
              if (menuItem.type === 'education_dropdown') {
                return (
                  <div key={menuItem.id}>
                    <button
                      type="button"
                      onClick={() => setMobileEducationOpen((v) => !v)}
                      className="w-full flex items-center justify-between py-2 text-base font-semibold text-[#212529] cursor-pointer"
                    >
                      <span>{menuItem.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          mobileEducationOpen ? 'rotate-180 text-[#DA2128]' : ''
                        }`}
                      />
                    </button>
                    {mobileEducationOpen && (
                      <div className="pl-3 space-y-1.5 mt-1 border-t border-[#E9ECEF] pt-2">
                        {activeEducationMenuItems.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              setMobileMenuOpen(false);
                              setSelectedEducationModal(item);
                            }}
                            className="block w-full text-left py-1.5 text-sm font-medium text-[#495057] hover:text-[#DA2128] cursor-pointer"
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }
              if (menuItem.type === 'scholarships_dropdown') {
                return (
                  <div key={menuItem.id}>
                    <button
                      type="button"
                      onClick={() => setMobileScholarshipsOpen((v) => !v)}
                      className="w-full flex items-center justify-between py-2 text-base font-semibold text-[#212529] cursor-pointer"
                    >
                      <span>{menuItem.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          mobileScholarshipsOpen ? 'rotate-180 text-[#DA2128]' : ''
                        }`}
                      />
                    </button>
                    {mobileScholarshipsOpen && (
                      <div className="pl-3 space-y-1.5 mt-1 border-t border-[#E9ECEF] pt-2">
                        {SCHOLARSHIP_ITEMS.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              setMobileMenuOpen(false);
                              setSelectedScholarshipModal(item);
                            }}
                            className="block w-full text-left py-1.5 text-sm font-medium text-[#495057] hover:text-[#DA2128] cursor-pointer"
                          >
                            {item.title}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }
              if (menuItem.type === 'projects_dropdown') {
                return (
                  <div key={menuItem.id}>
                    <button
                      type="button"
                      onClick={() => setMobileProjectsOpen((v) => !v)}
                      className="w-full flex items-center justify-between py-2 text-base font-semibold text-[#212529] cursor-pointer"
                    >
                      <span>{menuItem.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          mobileProjectsOpen ? 'rotate-180 text-[#DA2128]' : ''
                        }`}
                      />
                    </button>
                    {mobileProjectsOpen && (
                      <div className="pl-3 space-y-1.5 mt-1 border-t border-[#E9ECEF] pt-2">
                        {PROJECT_ITEMS.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              setMobileMenuOpen(false);
                              setSelectedProjectModal(item);
                            }}
                            className="block w-full text-left py-1.5 text-sm font-medium text-[#495057] hover:text-[#DA2128] cursor-pointer"
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }
              if (menuItem.type === 'competitions_dropdown') {
                return (
                  <div key={menuItem.id}>
                    <button
                      type="button"
                      onClick={() => setMobileCompetitionsOpen((v) => !v)}
                      className="w-full flex items-center justify-between py-2 text-base font-semibold text-[#212529] cursor-pointer"
                    >
                      <span>{menuItem.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          mobileCompetitionsOpen ? 'rotate-180 text-[#DA2128]' : ''
                        }`}
                      />
                    </button>
                    {mobileCompetitionsOpen && (
                      <div className="pl-3 space-y-1.5 mt-1 border-t border-[#E9ECEF] pt-2">
                        {NATIONAL_COMPETITION_ITEMS.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              setMobileMenuOpen(false);
                              setSelectedProjectModal(item);
                            }}
                            className="block w-full text-left py-1.5 text-sm font-medium text-[#495057] hover:text-[#DA2128] cursor-pointer"
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }
              if (menuItem.type === 'gundem_dropdown') {
                return (
                  <div key={menuItem.id}>
                    <button
                      type="button"
                      onClick={() => setMobileGundemOpen((v) => !v)}
                      className="w-full flex items-center justify-between py-2 text-base font-semibold text-[#212529] cursor-pointer"
                    >
                      <span>{menuItem.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          mobileGundemOpen ? 'rotate-180 text-[#DA2128]' : ''
                        }`}
                      />
                    </button>
                    {mobileGundemOpen && (
                      <div className="pl-3 space-y-1.5 mt-1 border-t border-[#E9ECEF] pt-2">
                        <a
                          href="#haberler"
                          onClick={() => setMobileMenuOpen(false)}
                          className="block py-1.5 text-sm font-medium text-[#495057] hover:text-[#DA2128]"
                        >
                          Haberler
                        </a>
                        <a
                          href="#haberler"
                          onClick={() => {
                            setMobileMenuOpen(false);
                            setNewsIndex(0);
                          }}
                          className="block py-1.5 text-sm font-medium text-[#495057] hover:text-[#DA2128]"
                        >
                          Duyurular & Etkinlikler
                        </a>
                      </div>
                    )}
                  </div>
                );
              }
              return null;
            })}

            {siteConfig.topBarShowHr !== false && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openHrModal();
                }}
                className="block w-full text-left py-2 text-base font-semibold text-[#212529] cursor-pointer"
              >
                {siteConfig.topBarHrLabel || 'İK / Kariyer Başvurusu'}
              </button>
            )}
            <div className="pt-3 flex flex-wrap items-center gap-3 text-xs font-semibold text-[#495057] border-t border-[#E9ECEF]">
              <a
                href={siteConfig.callCenterHref}
                className="inline-flex items-center gap-1.5 text-[#212529] hover:text-[#DA2128] tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#DA2128]" />
                <span>{siteConfig.callCenterDisplay}</span>
              </a>
              <a
                href={siteConfig.contactEmailHref}
                className="inline-flex items-center gap-1.5 text-[#212529] hover:text-[#DA2128]"
              >
                <Mail className="w-3.5 h-3.5 text-[#DA2128]" />
                <span>{siteConfig.contactEmail}</span>
              </a>
            </div>
            <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
              {siteConfig.topBarShowDijital !== false && (
                <a
                  href={siteConfig.digitalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3 rounded-xl font-bold text-center text-[#212529] bg-[#F8F9FA] border border-[#E9ECEF] inline-flex items-center justify-center gap-1.5"
                >
                  <Laptop className="w-4 h-4 text-[#DA2128]" />
                  <span>{siteConfig.topBarDijitalLabel || 'Dijital Platform'}</span>
                </a>
              )}
              {siteConfig.headerShowBursluluk !== false && (
                <a
                  href={siteConfig.burslulukUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3 rounded-xl font-semibold text-center text-[#495057] bg-[#F8F9FA] border border-[#E9ECEF]"
                >
                  {siteConfig.headerBurslulukLabel || 'Bursluluk Sınavı'}
                </a>
              )}
              {siteConfig.headerShowBilgiAl !== false && (
                <a
                  href={siteConfig.bilgiAlUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-3 rounded-xl font-bold text-white bg-[#DA2128] hover:bg-[#B0171D] text-center inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>{siteConfig.headerBilgiAlLabel || 'Ön Kayıt / Bilgi Al'}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        )}
      </header>

      {/* 2. TAM EKRAN SLAYT & SAYAÇLAR */}
      <section className="relative mb-16 lg:mb-24">
        <HeroSlider
          items={activeHeroSlides.map((s) => ({
            id: s.id,
            image: s.image,
            mobileImage: s.mobileImage,
            video: s.video,
            mobileVideo: s.mobileVideo,
            onlyImage: s.onlyImage,
            href: s.primaryCtaHref,
            alt: `${s.title} ${s.highlight}`.trim() || 'Slayt',
          }))}
          renderContent={(i) => {
            const slide = activeHeroSlides[i];
            const primaryHref = sanitizeHref(slide.primaryCtaHref, siteConfig.bilgiAlUrl);
            const secondaryHref = sanitizeHref(slide.secondaryCtaHref, siteConfig.bilgiAlUrl);
            return (
              <div className="max-w-3xl">
              <p className="text-xs sm:text-sm font-bold tracking-wide text-[#FFD6D8] mb-4">
                {slide.eyebrow}
              </p>

              <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold text-white leading-[1.14] tracking-tight mb-6 [text-wrap:balance]">
                {slide.title}{' '}
                <span className="text-[#FF6B70]">{slide.highlight}</span>
              </h1>

              <p className="text-base sm:text-lg lg:text-xl text-white/90 leading-relaxed max-w-2xl mb-9 font-normal">
                {slide.description}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                {slide.primaryCtaType === 'external' ? (
                  <a
                    href={primaryHref}
                    target={
                      getMediaIdFromUrl(primaryHref) || primaryHref.toLowerCase().endsWith('.pdf')
                        ? undefined
                        : '_blank'
                    }
                    rel="noreferrer"
                    onClick={(e) => {
                      if (
                        getMediaIdFromUrl(primaryHref) ||
                        primaryHref.toLowerCase().endsWith('.pdf')
                      ) {
                        e.preventDefault();
                        setPreviewPdf({ url: primaryHref, title: slide.primaryCtaLabel });
                      }
                    }}
                    className="px-7 py-4 rounded-2xl bg-[#DA2128] hover:bg-[#B0171D] text-white font-bold text-base shadow-lg transition-colors flex items-center gap-2.5 whitespace-nowrap"
                  >
                    <span>{slide.primaryCtaLabel}</span>
                    <ExternalLink className="w-5 h-5" />
                  </a>
                ) : slide.primaryCtaType === 'scroll' ? (
                  <a
                    href={primaryHref}
                    onClick={(e) => {
                      if (
                        getMediaIdFromUrl(primaryHref) ||
                        primaryHref.toLowerCase().endsWith('.pdf')
                      ) {
                        e.preventDefault();
                        setPreviewPdf({ url: primaryHref, title: slide.primaryCtaLabel });
                      }
                    }}
                    className="px-7 py-4 rounded-2xl bg-[#DA2128] hover:bg-[#B0171D] text-white font-bold text-base shadow-lg transition-colors flex items-center gap-2.5 whitespace-nowrap"
                  >
                    <span>{slide.primaryCtaLabel}</span>
                    <ArrowRight className="w-5 h-5" />
                  </a>
                ) : (
                  <a
                    href={siteConfig.bilgiAlUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-7 py-4 rounded-2xl bg-[#DA2128] hover:bg-[#B0171D] text-white font-bold text-base shadow-lg transition-colors flex items-center gap-2.5 whitespace-nowrap"
                  >
                    <span>{slide.primaryCtaLabel}</span>
                    <ArrowRight className="w-5 h-5" />
                  </a>
                )}

                {slide.secondaryCtaType === 'scroll' ? (
                  <a
                    href={secondaryHref}
                    onClick={(e) => {
                      if (
                        getMediaIdFromUrl(secondaryHref) ||
                        secondaryHref.toLowerCase().endsWith('.pdf')
                      ) {
                        e.preventDefault();
                        setPreviewPdf({ url: secondaryHref, title: slide.secondaryCtaLabel });
                      }
                    }}
                    className="px-6 py-4 rounded-2xl bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/30 text-white font-semibold text-base transition-colors flex items-center gap-2.5 whitespace-nowrap"
                  >
                    <MapPin className="w-5 h-5 text-[#FF6B70]" />
                    <span>{slide.secondaryCtaLabel}</span>
                  </a>
                ) : slide.secondaryCtaType === 'external' ? (
                  <a
                    href={secondaryHref}
                    target={
                      getMediaIdFromUrl(secondaryHref) || secondaryHref.toLowerCase().endsWith('.pdf')
                        ? undefined
                        : '_blank'
                    }
                    rel="noreferrer"
                    onClick={(e) => {
                      if (
                        getMediaIdFromUrl(secondaryHref) ||
                        secondaryHref.toLowerCase().endsWith('.pdf')
                      ) {
                        e.preventDefault();
                        setPreviewPdf({ url: secondaryHref, title: slide.secondaryCtaLabel });
                      }
                    }}
                    className="px-6 py-4 rounded-2xl bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/30 text-white font-semibold text-base transition-colors flex items-center gap-2.5 whitespace-nowrap"
                  >
                    <Sparkles className="w-5 h-5 text-[#FF6B70]" />
                    <span>{slide.secondaryCtaLabel}</span>
                  </a>
                ) : slide.secondaryCtaType === 'modal' ? (
                  <a
                    href={siteConfig.bilgiAlUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-6 py-4 rounded-2xl bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/30 text-white font-semibold text-base transition-colors flex items-center gap-2.5 whitespace-nowrap"
                  >
                    <Sparkles className="w-5 h-5 text-[#FF6B70]" />
                    <span>{slide.secondaryCtaLabel}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setVideoModalOpen(true)}
                    className="px-6 py-4 rounded-2xl bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/30 text-white font-semibold text-base transition-colors flex items-center gap-3 cursor-pointer whitespace-nowrap"
                  >
                    <span className="w-8 h-8 rounded-full bg-white text-[#DA2128] flex items-center justify-center">
                      <Play className="w-4 h-4 fill-[#DA2128] ml-0.5" />
                    </span>
                    <span>{slide.secondaryCtaLabel}</span>
                  </button>
                )}
              </div>
            </div>
            );
          }}
        />

        {siteConfig.showHeroMarquee && (
          <div className="w-full overflow-hidden bg-[#212529] py-3">
            <div className="flex w-max animate-okul-marquee">
              {[0, 1].map((dupIdx) => (
                <div key={dupIdx} className="flex items-center shrink-0">
                  {Array.from({ length: 8 }).map((_, itemIdx) => (
                    <span
                      key={itemIdx}
                      className="inline-flex items-center gap-4 px-5 text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] text-white whitespace-nowrap"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#DA2128]" />
                      <span>{siteConfig.heroMarqueeText}</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Floating 4'lü Animasyonlu Sayaç (Counter) Kartları */}
        <div id="kurumsal" className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 lg:mt-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
            {siteConfig.stats.map((stat, idx) => (
              <AnimatedCounter key={stat.id} item={stat} delayMs={idx * 90} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. EĞİTİM KADEMELERİ (Scroll Animasyonlu Kartlar) */}
      <section id="kademeler" className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-14">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-[#DA2128] mb-3">
                  <GraduationCap className="w-4 h-4" />
                  <span>Eğitim Kademelerimiz</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#212529] tracking-tight [text-wrap:balance]">
                  Her Yaş Grubuna Özel Bütüncül Eğitim
                </h2>
                <div className="flex flex-wrap gap-2 mt-2">
                  {[
                    'Anaokulu',
                    'İlkokul',
                    'Ortaokul',
                    'Lise (Anadolu Lisesi / Fen Lisesi)',
                  ].map((label, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-red-50/50 text-red-600 text-xs font-bold tracking-wide uppercase whitespace-nowrap"
                    >
                      {label}
                    </span>
                  ))}
                </div>
              </div>
              <p className="text-[#495057] max-w-md text-sm sm:text-base leading-relaxed">
                Okul öncesinden lise mezuniyetine kadar her gelişim dönemini öğrencimizin
                potansiyeline uygun bilimsel ve insani yöntemlerle planlıyoruz.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {educationStages.map((stage, idx) => (
              <ScrollReveal key={stage.id} delayMs={idx * 100} className="flex">
                <button
                  type="button"
                  onClick={() => setSelectedStageModal(stage)}
                  className="group relative bg-white rounded-2xl border border-[#E9ECEF] overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-1.5 transition-all duration-200 flex flex-col text-left cursor-pointer w-full"
                >
                  <div className="relative h-52 w-full overflow-hidden">
                    <ResilientImage
                      src={stage.image}
                      alt={stage.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#212529]/80 via-[#212529]/20 to-transparent" />
                    <span className="absolute bottom-3.5 left-4 right-4 text-white/95 text-xs font-semibold tracking-wide">
                      {stage.modelPhase} · {stage.ageRange}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between w-full">
                    <div>
                      <h3 className="text-xl font-extrabold text-[#212529] group-hover:text-[#DA2128] transition-colors">
                        {stage.title}
                      </h3>
                      <p className="text-xs font-semibold text-[#DA2128] mt-1 mb-3">
                        {stage.subtitle}
                      </p>
                      <p className="text-sm text-[#495057] leading-relaxed mb-5">
                        {stage.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#E9ECEF] flex items-center justify-between text-sm font-bold text-[#212529] group-hover:text-[#DA2128] transition-colors">
                      <span>Detaylı İncele</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </button>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>



      {/* 4. BÜTÜNCÜL EĞİTİM MODELİ & EĞİTİM YAKLAŞIMIMIZ */}
      <section
        id="hayat-denge-modeli"
        className="py-16 lg:py-24 bg-[#F8F9FA] border-y border-[#E9ECEF]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-[#DA2128] mb-3">
                <Sparkles className="w-4 h-4" />
                <span>Özgün Eğitim Felsefemiz</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#212529] tracking-tight [text-wrap:balance]">
                Akademik Başarıdan Daha Fazlası: Bütüncül Eğitim Modeli
              </h2>
              <p className="text-[#495057] mt-4 text-sm sm:text-base leading-relaxed">
                İnsanı zihinsel, duygusal, bedensel ve manevi yönleriyle bir bütün olarak ele alan
                modelimizle; mutlu, üretken ve geleceğe hazır bireyler yetiştiriyoruz.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={100}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              <div className="lg:col-span-5 flex flex-col">
                <div className="relative rounded-2xl overflow-hidden border border-[#E9ECEF] shadow-sm bg-white flex-1 min-h-[360px]">
                  <ResilientImage
                    src={activePillar.image}
                    alt={activePillar.title}
                    className="w-full h-full min-h-[360px] lg:h-full object-cover transition-opacity duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#212529]/85 via-[#212529]/25 to-transparent" />

                  <div className="absolute top-4 left-4 text-xs font-bold text-white bg-[#DA2128] px-3 py-1 rounded-lg">
                    {activePillar.badge}
                  </div>

                  <div className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur-md rounded-2xl p-5 border border-[#E9ECEF] shadow-md flex items-center justify-between gap-4">
                    <div>
                      <div className="text-xs font-semibold text-[#495057] tracking-wide">
                        {activePillar.metricLabel}
                      </div>
                      <div className="text-2xl sm:text-3xl font-extrabold text-[#DA2128] mt-0.5 tabular-nums">
                        {activePillar.metricValue}
                      </div>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-[#F8F9FA] border border-[#E9ECEF] flex items-center justify-center text-[#DA2128] shrink-0">
                      <BookOpen className="w-6 h-6" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col gap-5">
                <div
                  className="flex flex-wrap gap-2.5"
                  role="tablist"
                  aria-label="Bütüncül Eğitim Modeli Ayakları"
                >
                  {APPROACH_PILLARS.map((pillar) => {
                    const isActive = pillar.id === activePillarId;
                    return (
                      <button
                        key={pillar.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActivePillarId(pillar.id)}
                        className={`px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 transition-colors cursor-pointer border whitespace-nowrap ${
                          isActive
                            ? 'bg-[#DA2128] text-white border-[#DA2128] shadow-sm'
                            : 'bg-white text-[#495057] border-[#E9ECEF] hover:border-[#DA2128]/40 hover:text-[#212529]'
                        }`}
                      >
                        {renderPillarIcon(pillar.iconKey)}
                        <span>{pillar.shortTitle}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="bg-white rounded-2xl p-7 sm:p-8 border border-[#E9ECEF] shadow-sm flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-11 h-11 rounded-xl bg-[#DA2128]/10 text-[#DA2128] flex items-center justify-center shrink-0">
                        {renderPillarIcon(activePillar.iconKey)}
                      </div>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-[#212529]">
                        {activePillar.title}
                      </h3>
                    </div>

                    <p className="text-[#495057] leading-relaxed text-[15px] mb-6">
                      {activePillar.description}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-7">
                      {activePillar.features.map((feat, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#F8F9FA] border border-[#E9ECEF]"
                        >
                          <CheckCircle2 className="w-5 h-5 text-[#DA2128] shrink-0 mt-0.5" />
                          <span className="text-sm font-medium text-[#212529] leading-snug">
                            {feat}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#E9ECEF]">
                    <span className="text-xs font-medium text-[#495057]">
                      Bütüncül Eğitim Modeli hakkında detaylı sunum ve kampüs tanıtımı için:
                    </span>
                    <a
                      href={siteConfig.bilgiAlUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-5 py-2.5 rounded-xl bg-[#212529] hover:bg-[#DA2128] text-white text-sm font-bold transition-colors flex items-center gap-2 whitespace-nowrap"
                    >
                      <span>Eğitim Danışmanından Bilgi Al</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 4B. TOPLUMA FAYDA HAREKETİ (TOPLUM HİZMETİ PROGRAMI) */}
      <section id="topluma-fayda-hareketi" className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-14">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-[#DA2128] mb-3">
                  <HeartHandshake className="w-4 h-4" />
                  <span>{COMMUNITY_PROGRAM_INTRO.eyebrow}</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#212529] tracking-tight [text-wrap:balance]">
                  {COMMUNITY_PROGRAM_INTRO.title}
                </h2>
                <p className="text-[#495057] mt-4 text-sm sm:text-base leading-relaxed">
                  {COMMUNITY_PROGRAM_INTRO.description}
                </p>
              </div>
              <div className="shrink-0">
                <button
                  type="button"
                  onClick={() => setSelectedCommunityModal(COMMUNITY_PROGRAMS[0])}
                  className="px-5 py-3 rounded-xl bg-[#F8F9FA] hover:bg-[#DA2128] text-[#212529] hover:text-white border border-[#E9ECEF] text-sm font-bold transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <span>Tüm Programları İncele</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COMMUNITY_PROGRAMS.map((item, idx) => (
              <ScrollReveal key={item.id} delayMs={idx * 70} className="flex">
                <button
                  type="button"
                  onClick={() => setSelectedCommunityModal(item)}
                  className="group bg-white rounded-2xl border border-[#E9ECEF] hover:border-[#DA2128]/45 overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 flex flex-col text-left cursor-pointer w-full"
                >
                  <div className="relative h-48 w-full overflow-hidden">
                    <ResilientImage
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#212529]/85 via-[#212529]/25 to-transparent" />
                    <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-lg bg-[#DA2128] text-white text-[11px] font-bold shadow-sm">
                      {item.badge}
                    </span>
                    <div className="absolute bottom-3.5 left-4 right-4 text-white">
                      <h3 className="text-lg sm:text-xl font-extrabold text-white leading-snug">
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between w-full">
                    <div>
                      <p className="text-sm text-[#495057] leading-relaxed mb-4">
                        {item.shortDesc}
                      </p>
                      <div className="space-y-2 mb-5">
                        {item.cardHighlights.map((hl, hlIdx) => (
                          <div
                            key={hlIdx}
                            className="flex items-start gap-2 text-xs font-medium text-[#212529]"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#DA2128] shrink-0 mt-0.5" />
                            <span>{hl}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#E9ECEF] flex items-center justify-between text-sm font-bold text-[#212529] group-hover:text-[#DA2128] transition-colors">
                      <span>Program İçeriğini İncele</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </button>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. KAMPÜSLERİMİZ (Şehir Filtreli Kampüs Rehberi) */}
      <section id="kampusler" className="py-16 lg:py-24 bg-[#F8F9FA] border-y border-[#E9ECEF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-[#DA2128] mb-3">
                  <MapPin className="w-4 h-4" />
                  <span>{siteConfig.campusesSectionEyebrow || 'Size En Yakın Okul'}</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#212529] tracking-tight [text-wrap:balance]">
                  {siteConfig.campusesSectionTitle || 'Kampüslerimiz'}
                </h2>
                {siteConfig.campusesSectionDescription && (
                  <p className="text-sm text-[#495057] mt-2 max-w-2xl leading-relaxed">
                    {siteConfig.campusesSectionDescription}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap gap-2" role="group" aria-label="Şehir Filtresi">
                {dynamicCities.map((city) => {
                  const active = selectedCity === city;
                  return (
                    <button
                      key={city}
                      type="button"
                      onClick={() => setSelectedCity(city)}
                      className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer border whitespace-nowrap ${
                        active
                          ? 'bg-[#DA2128] text-white border-[#DA2128] shadow-sm'
                          : 'bg-[#F8F9FA] text-[#495057] border-[#E9ECEF] hover:bg-[#E9ECEF]/70'
                      }`}
                    >
                      {city}
                    </button>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredCampuses.map((campus, idx) => (
              <ScrollReveal key={campus.id} delayMs={idx * 60} className="flex">
                <div className="bg-white rounded-2xl border border-[#E9ECEF] shadow-sm hover:shadow-md transition-shadow flex flex-col overflow-hidden group w-full">
                  <div className="relative h-44 overflow-hidden">
                    <ResilientImage
                      src={campus.image}
                      alt={campus.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#212529]/80 via-[#212529]/20 to-transparent" />
                    <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                      <div className="text-xs text-white/85 font-medium">
                        {campus.city} · {campus.district}
                      </div>
                      <h3 className="text-base font-extrabold text-white leading-tight mt-0.5">
                        {campus.name}
                      </h3>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-semibold text-[#495057] mb-3 leading-relaxed">
                        {campus.grades.join(' · ')}
                      </p>

                      <div className="flex items-start gap-2 text-xs text-[#495057] leading-relaxed mb-4">
                        <MapPin className="w-4 h-4 text-[#DA2128] shrink-0 mt-0.5" />
                        <span>{campus.address}</span>
                      </div>
                    </div>

                    <div className="space-y-2 pt-3 border-t border-[#E9ECEF]">
                      <a
                        href={`?kampus=${campus.id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2 px-3 rounded-xl text-xs font-bold text-white bg-[#212529] hover:bg-[#DA2128] transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap"
                      >
                        <Globe className="w-3.5 h-3.5" />
                        <span>Kampüs Web Sitesine Git</span>
                      </a>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedCampusModal(campus)}
                          className="py-2 px-3 rounded-xl text-xs font-bold text-[#495057] bg-[#F8F9FA] hover:bg-[#E9ECEF] border border-[#E9ECEF] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Hızlı İncele
                        </button>
                        <a
                          href={siteConfig.bilgiAlUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="py-2 px-3 rounded-xl text-xs font-bold text-white bg-[#DA2128] hover:bg-[#B0171D] transition-colors whitespace-nowrap text-center"
                        >
                          Randevu Al
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. HAREKETLİ HABERLER VE ETKİNLİKLER SLIDER'I */}
      <section id="haberler" className="py-16 lg:py-24 bg-white">
        <div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          onMouseEnter={() => setNewsPaused(true)}
          onMouseLeave={() => setNewsPaused(false)}
        >
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-[#DA2128] mb-3">
                  <Calendar className="w-4 h-4" />
                  <span>Gündem · Güncel Haberler & Etkinlikler</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#212529] tracking-tight [text-wrap:balance]">
                  Okulumuzdan Haberler ve Başarı Hikayeleri
                </h2>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setNewsIndex((prev) => (prev <= 0 ? maxNewsIndex : prev - 1))
                  }
                  aria-label="Önceki Haberler"
                  className="w-11 h-11 rounded-xl bg-white hover:bg-[#DA2128] text-[#212529] hover:text-white border border-[#E9ECEF] flex items-center justify-center transition-colors shadow-sm cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setNewsIndex((prev) => (prev >= maxNewsIndex ? 0 : prev + 1))
                  }
                  aria-label="Sonraki Haberler"
                  className="w-11 h-11 rounded-xl bg-white hover:bg-[#DA2128] text-[#212529] hover:text-white border border-[#E9ECEF] flex items-center justify-center transition-colors shadow-sm cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </ScrollReveal>

          {/* Yatay Kaydırılabilir & Fareyle Sürüklenebilir Carousel Rayı */}
          <ScrollReveal delayMs={100}>
            <div
              className={`overflow-hidden select-none touch-pan-y ${
                maxNewsIndex > 0 ? 'cursor-grab active:cursor-grabbing' : ''
              }`}
              onPointerDown={handleNewsPointerDown}
              onPointerMove={handleNewsPointerMove}
              onPointerUp={handleNewsPointerEnd}
              onPointerCancel={handleNewsPointerEnd}
            >
              <div
                className={`flex ${
                  newsDragOffset === 0 ? 'transition-transform duration-500 ease-out' : ''
                }`}
                style={{
                  transform: `translateX(calc(-${(newsIndex * 100) / cardsPerView}% + ${newsDragOffset}px))`,
                }}
              >
                {activeNewsItems.map((item) => (
                  <div
                    key={item.id}
                    className="shrink-0 px-2.5"
                    style={{ width: `${100 / cardsPerView}%` }}
                  >
                    <article className="bg-white rounded-2xl border border-[#E9ECEF] overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col group h-full">
                      <button
                        type="button"
                        onClick={() => {
                          if (newsWasDraggedRef.current) return;
                          setSelectedNewsModal(item);
                        }}
                        className="text-left flex-1 flex flex-col cursor-pointer w-full h-full"
                      >
                        <div className="relative h-52 w-full overflow-hidden">
                          <ResilientImage
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-lg bg-[#DA2128] text-white text-xs font-bold tabular-nums shadow-sm">
                            {item.date}
                          </div>
                        </div>

                        <div className="p-6 flex-1 flex flex-col justify-between w-full">
                          <div>
                            <div className="text-xs font-bold text-[#DA2128]">
                              {item.category}
                            </div>
                            <h3 className="text-lg font-extrabold text-[#212529] mt-1.5 mb-3 leading-snug group-hover:text-[#DA2128] transition-colors">
                              {item.title}
                            </h3>
                            <p className="text-sm text-[#495057] leading-relaxed mb-5">
                              {item.excerpt}
                            </p>
                          </div>

                          <div className="pt-4 border-t border-[#E9ECEF] flex items-center justify-between text-sm font-bold text-[#212529] group-hover:text-[#DA2128]">
                            <span className="flex items-center gap-2">
                              <span>Devamını Oku</span>
                              {item.pdfUrl && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FFF5F5] text-[#DA2128] text-[11px] font-bold">
                                  <FileText className="w-3 h-3" />
                                  PDF
                                </span>
                              )}
                            </span>
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>
                      </button>
                    </article>
                  </div>
                ))}
              </div>
            </div>

            {/* Alt Pagination Dots */}
            {maxNewsIndex > 0 && (
              <div className="flex items-center justify-center gap-2 mt-8" role="tablist" aria-label="Haber Sayfaları">
                {Array.from({ length: maxNewsIndex + 1 }).map((_, idx) => {
                  const active = idx === newsIndex;
                  return (
                    <button
                      key={idx}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`Haber grubu ${idx + 1}`}
                      onClick={() => setNewsIndex(idx)}
                      className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                        active
                          ? 'w-7 bg-[#DA2128]'
                          : 'w-2.5 bg-[#495057]/25 hover:bg-[#495057]/50'
                      }`}
                    />
                  );
                })}
              </div>
            )}
          </ScrollReveal>

          {(siteConfig.documents || []).length > 0 && (
            <div className="mt-14 pt-12 border-t border-[#E9ECEF]">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                <div>
                  <p className="text-xs font-bold tracking-wide text-[#DA2128] mb-1.5">
                    KURUMSAL DOKÜMANLAR & PDF BROŞÜRLER
                  </p>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#212529]">
                    İndirilebilir Yayınlar ve Belgeler
                  </h3>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {(siteConfig.documents || []).map((docItem, idx) => (
                  <button
                    key={`${docItem.url}-${idx}`}
                    type="button"
                    onClick={() => setPreviewPdf({ url: docItem.url, title: docItem.title })}
                    className="group p-4 rounded-2xl bg-[#F8F9FA] hover:bg-white border border-[#E9ECEF] hover:border-[#DA2128]/50 hover:shadow-md transition-all text-left flex items-center gap-3.5 cursor-pointer"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#FFF5F5] text-[#DA2128] group-hover:bg-[#DA2128] group-hover:text-white transition-colors flex items-center justify-center shrink-0">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-extrabold text-[#212529] truncate group-hover:text-[#DA2128] transition-colors">
                        {docItem.title}
                      </div>
                      <div className="text-xs text-[#495057] mt-0.5 flex items-center gap-1">
                        <span>PDF Görüntüle / İndir</span>
                        <ArrowRight className="w-3 h-3" />
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 7. HIZLI ÖN KAYIT VE BİLGİ ALMA ALANI (CTA BANNER) */}
      <section className="py-16 lg:py-20 bg-[#F8F9FA] border-t border-[#E9ECEF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="relative rounded-3xl bg-gradient-to-br from-[#DA2128] via-[#C61B22] to-[#9E1218] p-8 sm:p-12 lg:p-16 text-white overflow-hidden shadow-xl text-center max-w-4xl mx-auto">
              <div className="relative z-10 space-y-6">
                <p className="text-xs font-bold tracking-wide text-white/90">
                  {siteConfig.ctaBannerEyebrow}
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight [text-wrap:balance]">
                  {siteConfig.ctaBannerTitle}
                </h2>
                <p className="text-white/95 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
                  {siteConfig.ctaBannerDescription}
                </p>
                <div className="pt-2">
                  <a
                    href={siteConfig.bilgiAlUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-white text-[#DA2128] hover:bg-[#F8F9FA] text-base font-extrabold shadow-lg transition-transform hover:scale-105"
                  >
                    <span>{siteConfig.ctaBannerButtonLabel}</span>
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 9. KURUMSAL FOOTER */}
      <ContactSection
        locations={[
          {
            id: 'genel-mudurluk',
            name: 'Genel Müdürlük',
            address: siteConfig.headquartersAddress,
            phone: siteConfig.callCenterDisplay,
            email: siteConfig.contactEmail,
            mapQuery: siteConfig.headquartersMapLocation || siteConfig.headquartersAddress,
            mapUrl: siteConfig.headquartersMapUrl,
          },
          ...activeCampuses.map((c) => ({
            id: c.id,
            name: c.name,
            address: c.address,
            phone: c.phone,
            email: c.email || siteConfig.contactEmail,
            mapQuery: c.mapLocation || c.address,
          })),
        ]}
      />

      <footer id="alt-bilgi" className="bg-[#2B3035] text-white/80 pt-16 pb-10 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            <div className="lg:col-span-4 space-y-5">
              <div className="flex flex-col leading-none">
                <span className="text-2xl font-extrabold tracking-tight text-white">
                  {siteConfig.brandTitle}
                </span>
                <div className="mt-2.5 w-full max-w-[290px] overflow-hidden border-l-2 border-[#DA2128] pl-2.5 py-1 bg-white/[0.05] rounded-r-lg">
                  <div className="inline-flex items-center gap-2 whitespace-nowrap animate-gercek-okul-glide">
                    <span className="w-2 h-2 rounded-full bg-[#DA2128] shrink-0" />
                    <span className="text-sm font-black uppercase tracking-[0.14em] text-[#FF5C63] drop-shadow-[0_0_10px_rgba(218,33,40,0.45)]">
                      {siteConfig.brandSlogan}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-white/75">
                {siteConfig.footerDescription}
              </p>

              <div className="flex items-center gap-3 pt-1">
                {[
                  { icon: <Instagram className="w-4 h-4" />, label: 'Instagram', href: siteConfig.instagramUrl },
                  { icon: <Youtube className="w-4 h-4" />, label: 'YouTube', href: siteConfig.youtubeUrl },
                  { icon: <Linkedin className="w-4 h-4" />, label: 'LinkedIn', href: siteConfig.linkedinUrl },
                  { icon: <Facebook className="w-4 h-4" />, label: 'Facebook', href: siteConfig.facebookUrl },
                ].map((s, idx) => (
                  <a
                    key={idx}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="w-9 h-9 rounded-xl bg-white/10 hover:bg-[#DA2128] text-white flex items-center justify-center transition-colors"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            <div className="lg:col-span-2">
              <h4 className="text-sm font-bold text-white mb-4">Hızlı Menü</h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedCorporateModal(
                        activeCorporateItems.find((i) => i.id === 'hakkimizda') ||
                          activeCorporateItems[0] ||
                          null
                      )
                    }
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    Hakkımızda / Mefkuremiz
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedCorporateModal(
                        activeCorporateItems.find((i) => i.id === 'yonetim-kurulu') ||
                          activeCorporateItems[1] ||
                          activeCorporateItems[0] ||
                          null
                      )
                    }
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    Yönetim Kurulu
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedCorporateModal(
                        activeCorporateItems.find((i) => i.id === 'okul-marsi') ||
                          activeCorporateItems[3] ||
                          activeCorporateItems[0] ||
                          null
                      )
                    }
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    Okul Marşı
                  </button>
                </li>
                <li>
                  <a href="#hayat-denge-modeli" className="hover:text-white transition-colors">
                    Bütüncül Eğitim Modeli
                  </a>
                </li>
                <li>
                  <a href="#kampusler" className="hover:text-white transition-colors">
                    Kampüslerimiz
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.burslulukUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors inline-flex items-center gap-1"
                  >
                    <span>Bursluluk Sınavı</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={openHrModal}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    İK / Kariyer
                  </button>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h4 className="text-sm font-bold text-white mb-4">Dijital</h4>
              <div className="flex flex-wrap gap-3">
                <a
                  href={siteConfig.digitalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-[#DA2128] text-white text-xs font-bold transition-colors inline-flex items-center gap-1.5"
                >
                  <Laptop className="w-3.5 h-3.5 text-[#FF6B70]" />
                  <span>Dijital Platform</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href={siteConfig.storeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-[#DA2128] text-white text-xs font-bold transition-colors inline-flex items-center gap-1.5"
                >
                  <ShoppingBag className="w-3.5 h-3.5 text-[#FF6B70]" />
                  <span>Okul Mağazası</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-3 space-y-4">
              <h4 className="text-sm font-bold text-white mb-4">İletişim & Genel Müdürlük</h4>
              <a
                href={siteConfig.callCenterHref}
                className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/5 border border-white/10 hover:border-[#DA2128] transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-[#DA2128] text-white flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-white/70 font-medium">Çağrı Merkezi</div>
                  <div className="text-lg font-extrabold text-white tabular-nums">
                    {siteConfig.callCenterDisplay}
                  </div>
                </div>
              </a>

              <div className="space-y-2 text-xs text-white/75 leading-relaxed">
                <a
                  href={siteConfig.headquartersMapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-2 hover:text-white transition-colors cursor-pointer"
                >
                  <MapPin className="w-4 h-4 text-[#FF6B70] shrink-0 mt-0.5" />
                  <span>{siteConfig.headquartersAddress}</span>
                </a>
                <a
                  href={siteConfig.contactEmailHref}
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#FF6B70] shrink-0" />
                  <span>{siteConfig.contactEmail}</span>
                </a>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#FF6B70] shrink-0" />
                  <span>{siteConfig.workingHours}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1"><span>{siteConfig.copyrightText}</span><span className="text-white/40">Designed By iso.code</span></div>
            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() =>
                  setInfoNotice(
                    '6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) uyarınca veli, öğrenci ve iş başvurusu verileri yalnızca eğitim ve insan kaynakları süreçleri kapsamında güvenle işlenmektedir.'
                  )
                }
                className="hover:text-white transition-colors cursor-pointer"
              >
                KVKK & Aydınlatma Metni
              </button>
              <button
                type="button"
                onClick={() =>
                  setInfoNotice(
                    'Web sitemizde kullanıcı deneyimini iyileştirmek amacıyla yalnızca temel oturum ve tercih çerezleri kullanılmaktadır.'
                  )
                }
                className="hover:text-white transition-colors cursor-pointer"
              >
                Çerez Politikası
              </button>
              <button
                type="button"
                onClick={() =>
                  setInfoNotice(
                    `Genel Müdürlük: ${siteConfig.headquartersAddress} | Çağrı Merkezi: ${siteConfig.callCenterDisplay}`
                  )
                }
                className="hover:text-white transition-colors cursor-pointer"
              >
                Bilgi Toplumu Hizmetleri
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* SABİT BUTONLAR: YUKARI ÇIK & WHATSAPP BİLGİ HATTI */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Yukarı Çık"
          className={`w-11 h-11 rounded-full bg-[#DA2128] hover:bg-[#B0171D] text-white shadow-lg flex items-center justify-center transition-all duration-300 cursor-pointer ${
            showScrollTop
              ? 'opacity-100 translate-y-0 pointer-events-auto'
              : 'opacity-0 translate-y-3 pointer-events-none'
          }`}
        >
          <ArrowUp className="w-5 h-5" />
        </button>

        <a
          href="https://wa.me/900000000000"
          target="_blank"
          rel="noreferrer"
          aria-label="WhatsApp Bilgi Hattı"
          className="flex items-center gap-2.5 bg-[#128C7E] hover:bg-[#0E7266] text-white px-4 py-3 rounded-full shadow-lg transition-colors"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="text-sm font-bold tracking-tight hidden sm:inline whitespace-nowrap">
            WhatsApp Bilgi Hattı
          </span>
        </a>
      </div>

      {/* MODAL 2: İK / KARİYER İŞ BAŞVURU MODALI */}
      {hrModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#212529]/70 backdrop-blur-sm overflow-y-auto"
          onClick={() => setHrModalOpen(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-[#E9ECEF] my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#F8F9FA] px-6 py-5 border-b border-[#E9ECEF] flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#DA2128] text-white flex items-center justify-center shrink-0">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-[#212529]">
                    Okul Adı İnsan Kaynakları – İş Başvuru Formu
                  </h3>
                  <p className="text-xs text-[#495057] mt-0.5">
                    Eğitim kadromuza ve idari ekibimize katılmak için özgeçmişinizi iletin.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setHrModalOpen(false)}
                aria-label="Kapat"
                className="p-2 rounded-xl hover:bg-[#E9ECEF] text-[#495057] cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 max-h-[82vh] overflow-y-auto">
              {hrSubmitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h4 className="text-2xl font-extrabold text-[#212529]">
                    Başvurunuz İnsan Kaynakları Departmanımıza İletilmiştir
                  </h4>
                  <p className="text-sm text-[#495057] max-w-md mx-auto leading-relaxed">
                    Sayın <strong>{hrForm.fullName}</strong>,{' '}
                    <strong>{hrForm.position}</strong> ({hrForm.branch}) pozisyonu için yaptığınız
                    başvuru İK sistemimize kaydedilmiştir
                    {hrResultEmailed
                      ? ' ve e-posta uygulamanız üzerinden iletilmek üzere hazırlanmıştır'
                      : ' ve değerlendirmeye alınmıştır'}
                    . Uygun pozisyonlarda sizinle <strong>{hrForm.email}</strong> veya{' '}
                    <strong className="tabular-nums">{hrForm.phone}</strong> üzerinden iletişime
                    geçilecektir.
                  </p>
                  <button
                    type="button"
                    onClick={() => setHrModalOpen(false)}
                    className="px-6 py-3 rounded-xl bg-[#212529] text-white text-sm font-bold hover:bg-[#DA2128] transition-colors cursor-pointer"
                  >
                    Kapat
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    setHrError(null);
                    setHrSubmitting(true);
                    try {
                      const res = await submitHrApplication({
                        fullName: hrForm.fullName,
                        birthOrTc: hrForm.birthOrTc,
                        phone: hrForm.phone,
                        email: hrForm.email,
                        position: hrForm.position,
                        branch: hrForm.branch,
                        campus: hrForm.campus,
                        coverLetter: hrForm.coverLetter,
                        cvFile: hrFile?.file || null,
                      });
                      setHrResultEmailed(res.emailed);
                      setHrSubmitted(true);
                      setHrFile(null);
                    } catch (err) {
                      setHrError(
                        err instanceof Error
                          ? err.message
                          : 'Başvuru gönderilirken bir sorun oluştu. Lütfen tekrar deneyiniz.'
                      );
                    } finally {
                      setHrSubmitting(false);
                    }
                  }}
                  className="space-y-4"
                >
                  {hrError && (
                    <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-[#DA2128] flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{hrError}</span>
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#495057] mb-1">
                        Ad Soyad *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Adınız ve Soyadınız"
                        value={hrForm.fullName}
                        onChange={(e) => setHrForm({ ...hrForm, fullName: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F9FA] border border-[#E9ECEF] text-sm focus:outline-none focus:border-[#DA2128] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#495057] mb-1">
                        T.C. Kimlik / Doğum Yılı (Opsiyonel)
                      </label>
                      <input
                        type="text"
                        placeholder="Örn: 1994"
                        value={hrForm.birthOrTc}
                        onChange={(e) => setHrForm({ ...hrForm, birthOrTc: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F9FA] border border-[#E9ECEF] text-sm focus:outline-none focus:border-[#DA2128] focus:bg-white tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#495057] mb-1">
                        Telefon Numarası *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="0 (5XX) XXX XX XX"
                        value={hrForm.phone}
                        onChange={(e) => setHrForm({ ...hrForm, phone: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F9FA] border border-[#E9ECEF] text-sm focus:outline-none focus:border-[#DA2128] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#495057] mb-1">
                        E-posta Adresi *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="ornek@eposta.com"
                        value={hrForm.email}
                        onChange={(e) => setHrForm({ ...hrForm, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F9FA] border border-[#E9ECEF] text-sm focus:outline-none focus:border-[#DA2128] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#495057] mb-1">
                        Başvurulan Pozisyon *
                      </label>
                      <select
                        value={hrForm.position}
                        onChange={(e) => setHrForm({ ...hrForm, position: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F9FA] border border-[#E9ECEF] text-sm focus:outline-none focus:border-[#DA2128] focus:bg-white"
                      >
                        {HR_POSITIONS.map((pos) => (
                          <option key={pos} value={pos}>
                            {pos}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#495057] mb-1">
                        Branş *
                      </label>
                      <select
                        value={hrForm.branch}
                        onChange={(e) => setHrForm({ ...hrForm, branch: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F9FA] border border-[#E9ECEF] text-sm focus:outline-none focus:border-[#DA2128] focus:bg-white"
                      >
                        {HR_BRANCHES.map((branch) => (
                          <option key={branch} value={branch}>
                            {branch}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#495057] mb-1">
                        Tercih Edilen Kampüs / Şehir *
                      </label>
                      <select
                        value={hrForm.campus}
                        onChange={(e) => setHrForm({ ...hrForm, campus: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F9FA] border border-[#E9ECEF] text-sm focus:outline-none focus:border-[#DA2128] focus:bg-white"
                      >
                        {activeCampuses.map((c) => (
                          <option key={c.id} value={`${c.city} — ${c.name}`}>
                            {c.city} — {c.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Özgeçmiş (CV) Sürükle-Bırak Yükleme Alanı */}
                  <div>
                    <label className="block text-xs font-bold text-[#495057] mb-1.5">
                      Özgeçmiş (CV) Dosyası (PDF, DOC, DOCX)
                    </label>
                    {hrFile ? (
                      <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#F8F9FA] border border-[#E9ECEF]">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-9 h-9 rounded-lg bg-[#DA2128]/10 text-[#DA2128] flex items-center justify-center shrink-0">
                            <FileText className="w-5 h-5" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-sm font-bold text-[#212529] truncate">
                              {hrFile.name}
                            </div>
                            <div className="text-xs text-[#495057] tabular-nums">
                              {hrFile.sizeLabel}
                            </div>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setHrFile(null)}
                          aria-label="Dosyayı Kaldır"
                          className="p-2 rounded-lg text-[#495057] hover:text-[#DA2128] hover:bg-white transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <label
                        onDragOver={(e) => {
                          e.preventDefault();
                          setHrDragOver(true);
                        }}
                        onDragLeave={() => setHrDragOver(false)}
                        onDrop={(e) => {
                          e.preventDefault();
                          setHrDragOver(false);
                          handleHrFileSelect(e.dataTransfer.files?.[0]);
                        }}
                        className={`flex flex-col items-center justify-center gap-2 px-4 py-6 rounded-2xl border-2 border-dashed transition-colors cursor-pointer text-center ${
                          hrDragOver
                            ? 'border-[#DA2128] bg-[#DA2128]/5'
                            : 'border-[#E9ECEF] bg-[#F8F9FA] hover:border-[#DA2128]/50'
                        }`}
                      >
                        <input
                          type="file"
                          accept=".pdf,.doc,.docx"
                          onChange={(e) => handleHrFileSelect(e.target.files?.[0])}
                          className="hidden"
                        />
                        <div className="w-10 h-10 rounded-xl bg-white border border-[#E9ECEF] text-[#DA2128] flex items-center justify-center shadow-sm">
                          <Upload className="w-5 h-5" />
                        </div>
                        <div className="text-sm font-semibold text-[#212529]">
                          CV dosyanızı buraya sürükleyin veya{' '}
                          <span className="text-[#DA2128] underline">bilgisayardan seçin</span>
                        </div>
                        <div className="text-xs text-[#495057]">
                          Maksimum 4.5 MB · PDF, DOC veya DOCX formatında
                        </div>
                      </label>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#495057] mb-1">
                      Kısa Ön Yazı / Tecrübe Özeti
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Eğitim geçmişiniz, mesleki deneyiminiz ve hedefleriniz hakkında kısaca bilgi veriniz..."
                      value={hrForm.coverLetter}
                      onChange={(e) => setHrForm({ ...hrForm, coverLetter: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F9FA] border border-[#E9ECEF] text-sm focus:outline-none focus:border-[#DA2128] focus:bg-white resize-none"
                    />
                  </div>

                  <label className="flex items-start gap-2.5 text-xs text-[#495057] cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      checked={hrForm.kvkk}
                      onChange={(e) => setHrForm({ ...hrForm, kvkk: e.target.checked })}
                      className="mt-0.5 accent-[#DA2128]"
                    />
                    <span>
                      Aday Aydınlatma Metni’ni okudum; özgeçmiş bilgilerimin Okul Adı
                      İnsan Kaynakları değerlendirme süreçlerinde kullanılmasını onaylıyorum.
                    </span>
                  </label>

                  <button
                    type="submit"
                    disabled={hrSubmitting}
                    className="w-full py-3.5 rounded-xl bg-[#DA2128] hover:bg-[#B0171D] disabled:opacity-60 text-white font-bold text-sm shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {hrSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Başvuru Kaydediliyor...</span>
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="w-4 h-4" />
                        <span>İş Başvurusunu Gönder</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: EĞİTİM KADEMESİ DETAY MODALI */}
      {selectedStageModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#212529]/70 backdrop-blur-sm"
          onClick={() => setSelectedStageModal(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-[#E9ECEF]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56">
              <ResilientImage
                src={selectedStageModal.image}
                alt={selectedStageModal.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#212529]/85 via-[#212529]/30 to-transparent" />
              <button
                type="button"
                onClick={() => setSelectedStageModal(null)}
                aria-label="Kapat"
                className="absolute top-4 right-4 p-2 rounded-full bg-white/95 text-[#212529] hover:bg-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-5 left-6 right-6 text-white">
                <div className="text-xs font-bold text-[#FFD6D8]">
                  {selectedStageModal.modelPhase} · {selectedStageModal.ageRange}
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                  {selectedStageModal.title}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <p className="text-[#495057] leading-relaxed text-[15px]">
                {selectedStageModal.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {selectedStageModal.highlights.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-[#F8F9FA] border border-[#E9ECEF]"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#DA2128] shrink-0 mt-0.5" />
                    <span className="text-sm font-semibold text-[#212529]">{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-[#E9ECEF]">
                <button
                  type="button"
                  onClick={() => setSelectedStageModal(null)}
                  className="px-5 py-2.5 rounded-xl bg-[#F8F9FA] text-[#495057] font-semibold text-sm hover:bg-[#E9ECEF] cursor-pointer"
                >
                  Kapat
                </button>
                <a
                  href={siteConfig.bilgiAlUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-2.5 rounded-xl bg-[#DA2128] hover:bg-[#B0171D] text-white font-bold text-sm flex items-center gap-2"
                >
                  <span>Bu Kademe İçin Bilgi Al</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 4: KAMPÜS İNCELEME MODALI */}
      {selectedCampusModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#212529]/70 backdrop-blur-sm"
          onClick={() => setSelectedCampusModal(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl border border-[#E9ECEF]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-52">
              <ResilientImage
                src={selectedCampusModal.image}
                alt={selectedCampusModal.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#212529]/85 to-transparent" />
              <button
                type="button"
                onClick={() => setSelectedCampusModal(null)}
                aria-label="Kapat"
                className="absolute top-4 right-4 p-2 rounded-full bg-white/95 text-[#212529] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-6 text-white">
                <div className="text-xs font-bold text-[#FFD6D8]">
                  {selectedCampusModal.city} · {selectedCampusModal.district}
                </div>
                <h3 className="text-2xl font-extrabold text-white">{selectedCampusModal.name}</h3>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <p className="text-xs font-bold text-[#DA2128]">
                {selectedCampusModal.grades.join(' · ')}
              </p>

              <div className="space-y-2 text-sm text-[#495057]">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#DA2128] shrink-0 mt-1" />
                  <span>{selectedCampusModal.address}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#DA2128] shrink-0" />
                  <span className="font-semibold text-[#212529] tabular-nums">
                    {selectedCampusModal.phone}
                  </span>
                </div>
              </div>

              <div className="bg-[#F8F9FA] rounded-2xl p-4 border border-[#E9ECEF]">
                <div className="text-xs font-bold text-[#212529] mb-2.5">
                  Kampüs Donatı Alanları
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedCampusModal.features.map((f, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 text-xs font-semibold text-[#495057]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#DA2128] shrink-0" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedCampusModal(null)}
                  className="px-4 py-2.5 rounded-xl bg-[#F8F9FA] text-[#495057] text-sm font-semibold cursor-pointer"
                >
                  Kapat
                </button>
                <a
                  href={`?kampus=${selectedCampusModal.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-[#212529] hover:bg-[#343A40] text-white text-sm font-bold flex items-center gap-2"
                >
                  <Globe className="w-4 h-4" />
                  <span>Kampüs Web Sitesini Aç</span>
                </a>
                <a
                  href={siteConfig.bilgiAlUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-[#DA2128] hover:bg-[#B0171D] text-white text-sm font-bold flex items-center gap-2"
                >
                  <span>Kampüs Randevusu Al</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 5: HABER DETAY MODALI */}
      {selectedNewsModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#212529]/70 backdrop-blur-sm"
          onClick={() => setSelectedNewsModal(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-[#E9ECEF]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-60">
              <ResilientImage
                src={selectedNewsModal.image}
                alt={selectedNewsModal.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedNewsModal(null)}
                aria-label="Kapat"
                className="absolute top-4 right-4 p-2 rounded-full bg-white/95 text-[#212529] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <div className="text-xs font-bold text-[#DA2128]">
                {selectedNewsModal.category} ·{' '}
                <span className="text-[#495057] tabular-nums">{selectedNewsModal.date}</span>
              </div>
              <h3 className="text-2xl font-extrabold text-[#212529] leading-snug">
                {selectedNewsModal.title}
              </h3>
              <p className="text-[#495057] leading-relaxed text-[15px]">
                {selectedNewsModal.content}
              </p>
              <div className="pt-4 border-t border-[#E9ECEF] flex flex-wrap items-center justify-between gap-3">
                {selectedNewsModal.pdfUrl ? (
                  <button
                    type="button"
                    onClick={() =>
                      setPreviewPdf({
                        url: selectedNewsModal.pdfUrl!,
                        title: selectedNewsModal.pdfTitle || selectedNewsModal.title,
                      })
                    }
                    className="px-5 py-2.5 rounded-xl bg-[#DA2128] hover:bg-[#B0171D] text-white text-sm font-bold transition-colors flex items-center gap-2 cursor-pointer"
                  >
                    <FileText className="w-4 h-4" />
                    <span>
                      {selectedNewsModal.pdfTitle || 'Ekli PDF Dosyasını Görüntüle / İndir'}
                    </span>
                  </button>
                ) : (
                  <span />
                )}
                <button
                  type="button"
                  onClick={() => setSelectedNewsModal(null)}
                  className="px-6 py-2.5 rounded-xl bg-[#212529] hover:bg-[#DA2128] text-white text-sm font-bold transition-colors cursor-pointer"
                >
                  Kapat
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 6: TANITIM FİLMİ MODALI */}
      {videoModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#212529]/85 backdrop-blur-sm"
          onClick={() => setVideoModalOpen(false)}
        >
          <div
            className="bg-[#16191D] rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 flex items-center justify-between border-b border-white/10 text-white">
              <span className="font-bold text-sm sm:text-base">
                Okul Adı · Bütüncül Eğitim Modeli Tanıtım Filmi
              </span>
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                aria-label="Kapat"
                className="p-1.5 rounded-lg hover:bg-white/10 text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative aspect-video bg-black flex flex-col items-center justify-center text-center p-8">
              <div className="w-16 h-16 rounded-full bg-[#DA2128] text-white flex items-center justify-center mb-4 shadow-lg">
                <Play className="w-7 h-7 fill-white ml-1" />
              </div>
              <h4 className="text-xl font-bold text-white mb-2">
                Bütüncül Eğitim Modeli ile Geleceğe Hazırlık
              </h4>
              <p className="text-sm text-white/75 max-w-md mb-6">
                Okul Adı kampüs yaşamı, değerler eğitimi ve STEM atölyelerimizi YouTube
                kanalımızdan izleyebilirsiniz.
              </p>
              <a
                href={siteConfig.youtubeIntroUrl}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-xl bg-white text-[#212529] font-bold text-sm hover:bg-[#DA2128] hover:text-white transition-colors inline-flex items-center gap-2"
              >
                <span>YouTube’da İzle</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 7: KURUMSAL BİLGİLENDİRME (KVKK / ÇEREZ / BİLGİ TOPLUMU) */}
      {infoNotice && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#212529]/70 backdrop-blur-sm"
          onClick={() => setInfoNotice(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-[#E9ECEF] space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-[#212529]">Kurumsal Bilgilendirme</h3>
              <button
                type="button"
                onClick={() => setInfoNotice(null)}
                aria-label="Kapat"
                className="p-1.5 rounded-lg hover:bg-[#F8F9FA] text-[#495057] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-[#495057] leading-relaxed">{infoNotice}</p>
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setInfoNotice(null)}
                className="px-5 py-2 rounded-xl bg-[#212529] hover:bg-[#DA2128] text-white text-sm font-bold transition-colors cursor-pointer"
              >
                Anladım
              </button>
            </div>
          </div>
        </div>
      )}



      {/* KURUMSAL DETAY MODALI */}
      {selectedCorporateModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={() => setSelectedCorporateModal(null)}
        >
          <div
            className={`bg-white rounded-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-[#E9ECEF] relative ${
              selectedCorporateModal.id === 'yonetim-kadrosu' ||
              selectedCorporateModal.id === 'genc-danisma-kurulu' ||
              selectedCorporateModal.id === 'kurumsal-kimlik-klavuzu' ||
              selectedCorporateModal.id === 'kurumsal-anlasmalar'
                ? 'max-w-5xl'
                : selectedCorporateModal.id === 'hakkimizda' ||
                    selectedCorporateModal.id === 'yonetim-kurulu' ||
                    selectedCorporateModal.id === 'danisma-kurulu'
                  ? 'max-w-4xl'
                  : selectedCorporateModal.id === 'okul-marsi'
                    ? 'max-w-3xl'
                    : 'max-w-2xl'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedCorporateModal(null)}
              className="absolute top-5 right-5 p-2 rounded-xl text-[#495057] hover:bg-[#F8F9FA] cursor-pointer"
              aria-label="Kapat"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-xs font-bold text-[#DA2128] tracking-wide mb-2">
              Kurumsal
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#212529]">
              {selectedCorporateModal.title}
            </h3>
            <p className="text-sm text-[#495057]/85 mt-1 mb-4">
              {selectedCorporateModal.subtitle}
            </p>

            {/* Hızlı Geçiş Sekmeleri */}
            <div className="flex flex-wrap gap-1.5 mb-6 pb-4 border-b border-[#E9ECEF]">
              {activeCorporateItems.map((item) => {
                const active = item.id === selectedCorporateModal.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSelectedCorporateModal(item);
                      setAboutSubTab('tumu');
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer border whitespace-nowrap ${
                      active
                        ? 'bg-[#DA2128] text-white border-[#DA2128]'
                        : 'bg-[#F8F9FA] text-[#495057] border-[#E9ECEF] hover:text-[#212529]'
                    }`}
                  >
                    {item.title}
                  </button>
                );
              })}
            </div>

            {/* HAKKIMIZDA / MEFKUREMİZ ÖZEL ZENGİN GÖRÜNÜMÜ */}
            {selectedCorporateModal.id === 'hakkimizda' ? (
              <div className="space-y-8">
                {/* Bölüm Kapak Görseli */}
                {selectedCorporateModal.image && (
                  <div className="relative rounded-2xl overflow-hidden border border-[#E9ECEF] h-52 sm:h-64">
                    <ResilientImage
                      src={selectedCorporateModal.image}
                      fallbackSrc={selectedCorporateModal.fallbackImage}
                      alt={selectedCorporateModal.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#16191D]/80 via-[#212529]/30 to-transparent" />
                    <div className="absolute bottom-5 left-6 right-6 text-white">
                      <p className="text-xs font-bold text-[#FFD6D8]">
                        Kuruluşumuzdan Bugüne
                      </p>
                      <h4 className="text-xl sm:text-2xl font-extrabold text-white mt-1 [text-wrap:balance]">
                        Okul Mefkûresi ve Medeniyet Yolculuğumuz
                      </h4>
                    </div>
                  </div>
                )}

                {/* Bölüm Filtre Sekmeleri */}
                <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F8F9FA] rounded-2xl border border-[#E9ECEF]">
                  {[
                    { id: 'tumu', label: 'Tümünü Gör' },
                    { id: 'mefkure', label: 'Mefkûremiz' },
                    { id: 'bizkimiz', label: 'Biz Kimiz & Ufkumuz' },
                    { id: 'kulupler', label: 'Kulüpler' },
                    { id: 'tarihce', label: 'Tarihçemiz' },
                  ].map((tab) => {
                    const active = aboutSubTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() =>
                          setAboutSubTab(
                            tab.id as 'tumu' | 'mefkure' | 'bizkimiz' | 'kulupler' | 'tarihce'
                          )
                        }
                        className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-white text-[#DA2128] shadow-sm border border-[#E9ECEF]'
                            : 'text-[#495057] hover:text-[#212529]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                {/* 1. MEFKÛREMİZ */}
                {(aboutSubTab === 'tumu' || aboutSubTab === 'mefkure') &&
                  selectedCorporateModal.mefkureParagraphs && (
                    <section className="space-y-4">
                      <div>
                        <p className="text-xs font-bold text-[#DA2128]">01 · Kurumsal Manifesto</p>
                        <h4 className="text-xl sm:text-2xl font-extrabold text-[#212529] mt-0.5">
                          Mefkûremiz
                        </h4>
                      </div>
                      <div className="bg-[#F8F9FA] rounded-2xl p-6 sm:p-7 border border-[#E9ECEF] space-y-4 text-[#495057] text-[15px] leading-[1.75]">
                        {selectedCorporateModal.mefkureParagraphs.map((paragraph, idx) => (
                          <p key={idx} className={idx === 0 ? 'font-semibold text-[#212529]' : ''}>
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    </section>
                  )}

                {/* 2. BİZ KİMİZ & UFKUMUZ */}
                {(aboutSubTab === 'tumu' || aboutSubTab === 'bizkimiz') && (
                  <section className="space-y-4">
                    <div>
                      <p className="text-xs font-bold text-[#DA2128]">02 · Kimlik ve Vizyon</p>
                      <h4 className="text-xl sm:text-2xl font-extrabold text-[#212529] mt-0.5">
                        Biz Kimiz? ve Ufkumuz
                      </h4>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {selectedCorporateModal.bizKimiz && (
                        <div className="bg-white rounded-2xl p-6 border border-[#E9ECEF] shadow-sm flex flex-col justify-between">
                          <div>
                            <div className="w-10 h-10 rounded-xl bg-[#DA2128]/10 text-[#DA2128] flex items-center justify-center mb-4">
                              <Users className="w-5 h-5" />
                            </div>
                            <h5 className="text-lg font-extrabold text-[#212529] mb-2.5">
                              Biz Kimiz?
                            </h5>
                            <p className="text-sm sm:text-[15px] text-[#495057] leading-relaxed">
                              {selectedCorporateModal.bizKimiz}
                            </p>
                          </div>
                        </div>
                      )}

                      {selectedCorporateModal.ufkumuz && (
                        <div className="bg-white rounded-2xl p-6 border border-[#E9ECEF] shadow-sm flex flex-col justify-between">
                          <div>
                            <div className="w-10 h-10 rounded-xl bg-[#DA2128]/10 text-[#DA2128] flex items-center justify-center mb-4">
                              <Globe2 className="w-5 h-5" />
                            </div>
                            <h5 className="text-lg font-extrabold text-[#212529] mb-2.5">
                              Ufkumuz
                            </h5>
                            <p className="text-sm sm:text-[15px] text-[#495057] leading-relaxed">
                              {selectedCorporateModal.ufkumuz}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </section>
                )}

                {/* 3. SİMURG */}
                {(aboutSubTab === 'tumu' || aboutSubTab === 'kulupler') &&
                  selectedCorporateModal.kulupler && (
                    <section className="space-y-4">
                      <div>
                        <p className="text-xs font-bold text-[#DA2128]">03 · Kurumsal İmge</p>
                        <h4 className="text-xl sm:text-2xl font-extrabold text-[#212529] mt-0.5">
                          Kulüpler
                        </h4>
                      </div>
                      <div className="rounded-2xl p-6 sm:p-7 bg-[#212529] text-white border border-[#212529]">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-10 h-10 rounded-xl bg-[#DA2128] text-white flex items-center justify-center shrink-0">
                            <Sparkles className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="text-xs font-bold text-[#FFD6D8]">
                              Zümrüdü Anka’nın Bilgeliği
                            </div>
                            <h5 className="text-lg font-extrabold text-white">
                              Artık Küllerimizden Doğma Zamanı
                            </h5>
                          </div>
                        </div>
                        <p className="text-sm sm:text-[15px] text-white/90 leading-[1.75]">
                          {selectedCorporateModal.kulupler}
                        </p>
                      </div>
                    </section>
                  )}

                {/* 4. TARİHÇEMİZ (GÖRSELLİ ZAMAN ÇİZELGESİ) */}
                {(aboutSubTab === 'tumu' || aboutSubTab === 'tarihce') &&
                  selectedCorporateModal.historyTimeline && (
                    <section className="space-y-5">
                      <div>
                        <p className="text-xs font-bold text-[#DA2128]">
                          04 · Kuruluşumuzdan Bugüne Yolculuğumuz
                        </p>
                        <h4 className="text-xl sm:text-2xl font-extrabold text-[#212529] mt-0.5">
                          Tarihçemiz
                        </h4>
                      </div>

                      <div className="space-y-5">
                        {selectedCorporateModal.historyTimeline.map((milestone, idx) => (
                          <article
                            key={milestone.year}
                            className="bg-white rounded-2xl border border-[#E9ECEF] overflow-hidden shadow-sm grid grid-cols-1 md:grid-cols-12 items-stretch"
                          >
                            <div
                              className={`md:col-span-5 relative aspect-[4/3] md:aspect-auto md:min-h-[210px] ${
                                idx % 2 === 1 ? 'md:order-2' : ''
                              }`}
                            >
                              <ResilientImage
                                src={milestone.image}
                                alt={`${milestone.year} — ${milestone.title}`}
                                className="w-full h-full object-cover"
                              />
                              <div className="absolute top-3 left-3 px-3 py-1 rounded-xl bg-[#DA2128] text-white text-sm font-extrabold tabular-nums shadow-md">
                                {milestone.year}
                              </div>
                            </div>

                            <div
                              className={`md:col-span-7 p-5 sm:p-6 flex flex-col justify-center ${
                                idx % 2 === 1 ? 'md:order-1' : ''
                              }`}
                            >
                              <div className="text-xs font-bold text-[#DA2128] tabular-nums mb-1">
                                {milestone.year} · Dönüm Noktası
                              </div>
                              <h5 className="text-lg sm:text-xl font-extrabold text-[#212529] mb-2.5 leading-snug">
                                {milestone.title}
                              </h5>
                              <p className="text-sm text-[#495057] leading-relaxed">
                                {milestone.description}
                              </p>
                            </div>
                          </article>
                        ))}
                      </div>
                    </section>
                  )}
              </div>
            ) : selectedCorporateModal.id === 'okul-marsi' ||
              (selectedCorporateModal.anthemVerses &&
                selectedCorporateModal.anthemVerses.length > 0) ? (
              <div className="space-y-6">
                {/* YouTube Video Oynatıcı */}
                {selectedCorporateModal.youtubeEmbedUrl && (
                  <div className="rounded-2xl overflow-hidden border border-[#E9ECEF] bg-[#16191D] shadow-sm">
                    <div className="aspect-video w-full">
                      <iframe
                        src={selectedCorporateModal.youtubeEmbedUrl}
                        title={selectedCorporateModal.title}
                        className="w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                    {selectedCorporateModal.youtubeUrl && (
                      <div className="px-5 py-3 bg-[#F8F9FA] border-t border-[#E9ECEF] flex flex-wrap items-center justify-between gap-3">
                        <span className="text-xs font-semibold text-[#495057]">
                          Okul Adı Resmî Kurumsal Marşı
                        </span>
                        <a
                          href={selectedCorporateModal.youtubeUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#DA2128] hover:text-[#B0171D] transition-colors whitespace-nowrap"
                        >
                          <Play className="w-3.5 h-3.5 fill-[#DA2128]" />
                          <span>YouTube’da İzle</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    )}
                  </div>
                )}

                {/* Marş Kıtaları */}
                {selectedCorporateModal.anthemVerses &&
                  selectedCorporateModal.anthemVerses.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {selectedCorporateModal.anthemVerses.map((stanza, idx) => (
                        <div
                          key={idx}
                          className="bg-[#F8F9FA] rounded-2xl p-5 border border-[#E9ECEF] flex flex-col justify-between space-y-4"
                        >
                          <div>
                            <div className="text-xs font-bold text-[#DA2128] tabular-nums mb-2.5">
                              0{idx + 1}. Kıta
                            </div>
                            <div className="space-y-1 text-[15px] text-[#212529] font-medium leading-relaxed">
                              {stanza.verse.map((line, lIdx) => (
                                <p key={lIdx}>{line}</p>
                              ))}
                            </div>
                          </div>

                          <div className="pt-3 border-t border-[#E9ECEF] space-y-1 text-sm font-bold text-[#DA2128] italic">
                            {stanza.chorus.map((line, cIdx) => (
                              <p key={cIdx}>{line}</p>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                {selectedCorporateModal.author && (
                  <div className="flex items-center justify-end text-sm font-bold text-[#212529] pt-1">
                    Söz: <span className="text-[#DA2128] ml-1.5">{selectedCorporateModal.author}</span>
                  </div>
                )}
              </div>
            ) : selectedCorporateModal.id === 'kurumsal-kimlik-klavuzu' ? (
              /* KURUMSAL KİMLİK KILAVUZU GÖRÜNÜMÜ */
              (() => {
                const brandLogos = selectedCorporateModal.brandGroupLogos ?? BRAND_GROUP_LOGOS;
                const brandPaletteImg =
                  selectedCorporateModal.brandPaletteImageUrl ?? BRAND_PALETTE_IMAGE_URL;
                const brandColors = selectedCorporateModal.brandColors ?? BRAND_COLORS;
                const brandRules =
                  selectedCorporateModal.brandGuidelineRules ?? BRAND_GUIDELINE_RULES;
                return (
                  <div className="space-y-8">
                    <div className="space-y-3 text-[#495057] text-sm sm:text-[15px] leading-[1.75] bg-[#F8F9FA] p-5 sm:p-6 rounded-2xl border border-[#E9ECEF]">
                      {selectedCorporateModal.content.map((line, i) => (
                        <p key={i}>{line}</p>
                      ))}
                    </div>

                    {/* Okul Logoları */}
                    <section className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="text-xs font-bold text-[#DA2128]">01 · Marka Mimarisi</p>
                          <h4 className="text-xl font-extrabold text-[#212529] mt-0.5">
                            Okul Logoları
                          </h4>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {brandLogos.map((brand, bIdx) => (
                          <article
                            key={bIdx}
                            className="rounded-2xl border border-[#E9ECEF] overflow-hidden bg-white shadow-sm flex flex-col"
                          >
                            <div
                              className={`h-32 px-6 py-5 flex items-center justify-center border-b border-[#E9ECEF] ${
                                brand.darkBg ? 'bg-[#212529]' : 'bg-[#F8F9FA]'
                              }`}
                            >
                              <ResilientImage
                                src={brand.logoUrl}
                                alt={brand.name}
                                className="max-h-16 max-w-full object-contain"
                                compact
                              />
                            </div>
                            <div className="p-4 flex-1">
                              <h5 className="text-sm font-extrabold text-[#212529]">{brand.name}</h5>
                              <p className="text-xs text-[#495057] mt-1 leading-relaxed">{brand.role}</p>
                            </div>
                          </article>
                        ))}
                      </div>
                    </section>

                    {/* Kurumsal Renk Paleti */}
                    <section className="space-y-4">
                      <div className="flex items-center gap-2">
                        <Palette className="w-5 h-5 text-[#DA2128]" />
                        <div>
                          <p className="text-xs font-bold text-[#DA2128]">02 · Renk Sistemi</p>
                          <h4 className="text-xl font-extrabold text-[#212529]">
                            Kurumsal Renk Paleti ve Tonlar
                          </h4>
                        </div>
                      </div>
                      {brandPaletteImg && (
                        <div className="rounded-2xl overflow-hidden border border-[#E9ECEF] bg-white p-6 shadow-sm flex items-center justify-center">
                          <ResilientImage
                            src={brandPaletteImg}
                            alt="Kurumsal Renk Paleti"
                            className="max-h-48 max-w-full object-contain"
                          />
                        </div>
                      )}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {brandColors.map((swatch, sIdx) => (
                          <article
                            key={sIdx}
                            className="rounded-2xl border border-[#E9ECEF] overflow-hidden bg-white shadow-sm flex flex-col"
                          >
                            <div
                              className="h-24 p-4 flex flex-col justify-end border-b border-[#E9ECEF]"
                              style={{ backgroundColor: swatch.hex }}
                            >
                              <span
                                className={`text-sm font-extrabold tabular-nums ${
                                  swatch.textLight ? 'text-white' : 'text-[#212529]'
                                }`}
                              >
                                {swatch.hex}
                              </span>
                              <span
                                className={`text-[11px] font-semibold tabular-nums ${
                                  swatch.textLight ? 'text-white/80' : 'text-[#495057]'
                                }`}
                              >
                                {swatch.rgb}
                              </span>
                            </div>
                            <div className="p-4 flex-1">
                              <h5 className="text-sm font-extrabold text-[#212529]">{swatch.name}</h5>
                              <p className="text-xs text-[#495057] mt-1 leading-relaxed">
                                {swatch.usage}
                              </p>
                            </div>
                          </article>
                        ))}
                      </div>
                    </section>

                    {/* Temel Uygulama Kuralları */}
                    <section className="space-y-4">
                      <div>
                        <p className="text-xs font-bold text-[#DA2128]">03 · Temel Standartlar</p>
                        <h4 className="text-xl font-extrabold text-[#212529] mt-0.5">
                          Logo ve Tipografi Kullanım Kuralları
                        </h4>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {brandRules.map((rule, rIdx) => (
                          <div
                            key={rIdx}
                            className="p-5 rounded-2xl bg-[#F8F9FA] border border-[#E9ECEF] space-y-2"
                          >
                            <div className="flex items-center gap-2 text-sm font-extrabold text-[#212529]">
                              <CheckCircle2 className="w-4 h-4 text-[#DA2128] shrink-0" />
                              <span>{rule.title}</span>
                            </div>
                            <p className="text-xs sm:text-sm text-[#495057] leading-relaxed">
                              {rule.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </section>

                    {/* Resmî PDF Kılavuz Görüntüleyici */}
                    {brandGuidePdfHref && (
                      <section className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <p className="text-xs font-bold text-[#DA2128]">04 · Resmî Doküman</p>
                            <h4 className="text-xl font-extrabold text-[#212529] mt-0.5">
                              Okul Adı Kurumsal Kimlik Kılavuzu (PDF)
                            </h4>
                          </div>
                          <a
                            href={brandGuidePdfHref}
                            target="_blank"
                            rel="noreferrer"
                            className="px-4 py-2.5 rounded-xl bg-[#DA2128] hover:bg-[#B0171D] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 shadow-sm transition-colors"
                          >
                            <FileText className="w-4 h-4" />
                            <span>Kılavuzu PDF Olarak Aç / İndir</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                        <div className="rounded-2xl overflow-hidden border border-[#E9ECEF] bg-[#F8F9FA] shadow-sm">
                          <iframe
                            src={brandGuidePdfHref}
                            title="Okul Adı Kurumsal Kimlik Kılavuzu"
                            className="w-full h-[520px] bg-white"
                          />
                        </div>
                      </section>
                    )}
                  </div>
                );
              })()
            ) : selectedCorporateModal.id === 'kurumsal-anlasmalar' ? (
              /* KURUMSAL ANLAŞMALAR GÖRÜNÜMÜ */
              (() => {
                const agreementsList = selectedCorporateModal.agreements ?? CORPORATE_AGREEMENTS;
                const agreementCategories: (
                  | 'Tümü'
                  | 'Kurumsal Firma'
                  | 'Sendika & STK'
                  | 'Kamu & Üniversite'
                  | 'Finans'
                )[] = ['Tümü', 'Kurumsal Firma', 'Sendika & STK', 'Kamu & Üniversite', 'Finans'];
                const normalizedQuery = agreementSearch.trim().toLocaleLowerCase('tr-TR');
                const visibleAgreements = agreementsList.filter((item) => {
                  const categoryMatch =
                    agreementCategory === 'Tümü' || item.category === agreementCategory;
                  const searchMatch =
                    !normalizedQuery ||
                    item.name.toLocaleLowerCase('tr-TR').includes(normalizedQuery) ||
                    item.discountHighlight.toLocaleLowerCase('tr-TR').includes(normalizedQuery) ||
                    item.description.toLocaleLowerCase('tr-TR').includes(normalizedQuery);
                  return categoryMatch && searchMatch;
                });

                return (
                  <div className="space-y-6">
                    <div className="bg-[#F8F9FA] p-5 sm:p-6 rounded-2xl border border-[#E9ECEF] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      <div className="space-y-2 max-w-3xl">
                        <div className="inline-flex items-center gap-2 text-xs font-bold text-[#DA2128]">
                          <Handshake className="w-4 h-4" />
                          <span className="tabular-nums">
                            {agreementsList.length} Anlaşmalı Kurum ve Kuruluş
                          </span>
                        </div>
                        {selectedCorporateModal.content.map((line, i) => (
                          <p key={i} className="text-sm sm:text-[15px] text-[#495057] leading-relaxed">
                            {line}
                          </p>
                        ))}
                      </div>
                      <a
                        href={siteConfig.bilgiAlUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="px-5 py-3 rounded-xl bg-[#DA2128] hover:bg-[#B0171D] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 shadow-sm transition-colors shrink-0 self-start lg:self-center"
                      >
                        <span>Kurumsal İndirimle Bilgi Al</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>

                    {/* Arama ve Kategori Filtreleri */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                      <div className="relative flex-1 max-w-md">
                        <Search className="w-4 h-4 text-[#495057]/70 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="text"
                          value={agreementSearch}
                          onChange={(e) => setAgreementSearch(e.target.value)}
                          placeholder="Kurum, sendika, banka veya üniversite ara..."
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F8F9FA] border border-[#E9ECEF] text-sm text-[#212529] focus:outline-none focus:border-[#DA2128] focus:bg-white transition-colors"
                        />
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {agreementCategories.map((cat) => {
                          const active = agreementCategory === cat;
                          return (
                            <button
                              key={cat}
                              type="button"
                              onClick={() => setAgreementCategory(cat)}
                              className={`px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer border whitespace-nowrap ${
                                active
                                  ? 'bg-[#212529] text-white border-[#212529]'
                                  : 'bg-[#F8F9FA] text-[#495057] border-[#E9ECEF] hover:text-[#212529]'
                              }`}
                            >
                              {cat}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Anlaşmalı Kurum Kartları */}
                    {visibleAgreements.length === 0 ? (
                      <div className="p-8 rounded-2xl bg-[#F8F9FA] border border-[#E9ECEF] text-center space-y-3">
                        <p className="text-sm font-semibold text-[#495057]">
                          Arama kriterlerinize uygun anlaşmalı kurum bulunamadı.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setAgreementSearch('');
                            setAgreementCategory('Tümü');
                          }}
                          className="px-4 py-2 rounded-xl bg-white border border-[#E9ECEF] text-xs font-bold text-[#DA2128] hover:bg-[#E9ECEF] cursor-pointer"
                        >
                          Filtreleri Temizle
                        </button>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {visibleAgreements.map((partner) => (
                          <article
                            key={partner.id}
                            className="bg-white rounded-2xl border border-[#E9ECEF] hover:border-[#DA2128]/40 shadow-sm overflow-hidden flex flex-col transition-colors"
                          >
                            <div className="h-28 px-5 py-4 bg-white border-b border-[#E9ECEF] flex items-center justify-center relative">
                              <ResilientImage
                                src={partner.logoUrl}
                                alt={partner.name}
                                className="max-h-16 max-w-full object-contain"
                                compact
                              />
                              <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-md bg-[#F8F9FA] border border-[#E9ECEF] text-[10px] font-bold text-[#495057]">
                                {partner.category}
                              </span>
                            </div>
                            <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3 bg-[#F8F9FA]/40">
                              <div className="space-y-2">
                                <h4 className="text-sm sm:text-base font-extrabold text-[#212529]">
                                  {partner.name}
                                </h4>
                                <div className="px-2.5 py-1.5 rounded-lg bg-[#DA2128]/10 text-[#DA2128] text-xs font-bold leading-snug">
                                  {partner.discountHighlight}
                                </div>
                                <p className="text-xs text-[#495057] leading-relaxed">
                                  {partner.description}
                                </p>
                              </div>
                            </div>
                          </article>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })()
            ) : (
              <>
                {/* Bölüm Kapak Görseli */}
                {selectedCorporateModal.image && (
                  <div className="mb-5 rounded-2xl overflow-hidden border border-[#E9ECEF] h-52 sm:h-64">
                    <ResilientImage
                      src={selectedCorporateModal.image}
                      fallbackSrc={selectedCorporateModal.fallbackImage}
                      alt={selectedCorporateModal.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                {/* Metin Paragrafları */}
                {selectedCorporateModal.content && selectedCorporateModal.content.length > 0 && (
                  <div className="space-y-3 text-[#495057] text-sm sm:text-base leading-relaxed bg-[#F8F9FA] p-5 rounded-2xl border border-[#E9ECEF]">
                    {selectedCorporateModal.content.map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>
                )}

                {/* Genç Danışma Kurulu: Kampüslere Göre Üstte 2 Öğrenci Resmi, Altta Kampüs Adı */}
                {selectedCorporateModal.campusDelegations &&
                  selectedCorporateModal.campusDelegations.length > 0 && (
                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {selectedCorporateModal.campusDelegations.map((campus, idx) => (
                        <article
                          key={idx}
                          className="bg-white rounded-2xl border border-[#E9ECEF] shadow-sm overflow-hidden flex flex-col"
                        >
                          <div className="grid grid-cols-2 gap-2.5 p-3 bg-[#F8F9FA]">
                            {campus.students.map((student, sIdx) => (
                              <div
                                key={sIdx}
                                className="aspect-[4/5] rounded-xl overflow-hidden border border-[#E9ECEF] bg-white"
                              >
                                <ResilientImage
                                  src={student.image}
                                  fallbackSrc={student.fallbackImage}
                                  alt={`${campus.campusName} - ${student.label}`}
                                  fallbackText={student.label}
                                  className="w-full h-full object-cover object-top"
                                />
                              </div>
                            ))}
                          </div>
                          <div className="px-4 py-3.5 bg-white border-t border-[#E9ECEF] flex items-center justify-between gap-2">
                            <h4 className="text-sm font-extrabold text-[#212529]">
                              {campus.campusName}
                            </h4>
                            <span className="text-xs font-semibold text-[#DA2128] whitespace-nowrap tabular-nums">
                              2 Öğrenci
                            </span>
                          </div>
                        </article>
                      ))}
                    </div>
                  )}

                {/* Kişi Kartları: Soy Ağacı (Yönetim Kadrosu), Danışma Kurulu (Üstte Foto, Altta İsim & Bilgi), Yönetim Kurulu veya Kompakt */}
                {selectedCorporateModal.members && selectedCorporateModal.members.length > 0 && (
                  selectedCorporateModal.members.some((m) => m.tier !== undefined) ? (
                    <div className="mt-6 bg-[#F8F9FA] rounded-2xl border border-[#E9ECEF] p-5 sm:p-7">
                      {/* 1. Kademe: Genel Müdür */}
                      <div className="flex flex-col items-center gap-4">
                        {selectedCorporateModal.members
                          .filter((m) => m.tier === 1)
                          .map((member, idx) => (
                            <article
                              key={idx}
                              className="w-full max-w-[230px] bg-white rounded-2xl border-2 border-[#DA2128]/35 shadow-sm overflow-hidden text-center"
                            >
                              <div className="relative w-full aspect-[4/5] shrink-0 overflow-hidden bg-[#F8F9FA] border-b border-[#E9ECEF]">
                                <ResilientImage
                                  src={member.image || ''}
                                  fallbackSrc={member.fallbackImage}
                                  alt={member.name}
                                  fallbackText={member.name}
                                  className="absolute inset-0 w-full h-full object-cover object-top"
                                />
                              </div>
                              <div className="p-3.5">
                                <h4 className="text-sm sm:text-base font-extrabold text-[#212529]">
                                  {member.name}
                                </h4>
                                <div className="text-xs font-bold text-[#DA2128] mt-1">
                                  {member.role}
                                </div>
                              </div>
                            </article>
                          ))}
                      </div>

                      {/* Bağlantı: 1. Kademeden 2. Kademeye */}
                      <div className="flex flex-col items-center">
                        <div className="w-0.5 h-6 sm:h-7 bg-[#DA2128]/35" />
                        <div className="sm:hidden text-[11px] font-bold text-[#DA2128] mb-3 px-3 py-1 rounded-lg bg-white border border-[#E9ECEF]">
                          Genel Müdür Yardımcıları
                        </div>
                      </div>

                      {/* 2. Kademe: Genel Müdür Yardımcıları */}
                      <div className="relative max-w-3xl mx-auto">
                        <div className="hidden sm:block absolute top-0 left-[16.666%] right-[16.666%] h-0.5 bg-[#DA2128]/35" />
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          {selectedCorporateModal.members
                            .filter((m) => m.tier === 2)
                            .map((member, idx) => (
                              <div key={idx} className="flex flex-col items-center">
                                <div className="hidden sm:block w-0.5 h-5 bg-[#DA2128]/35" />
                                <article className="w-full max-w-[230px] sm:max-w-none bg-white rounded-2xl border border-[#E9ECEF] shadow-sm overflow-hidden text-center h-full flex flex-col">
                                  <div className="relative w-full aspect-[4/5] shrink-0 overflow-hidden bg-[#F8F9FA] border-b border-[#E9ECEF]">
                                    <ResilientImage
                                      src={member.image || ''}
                                      fallbackSrc={member.fallbackImage}
                                      alt={member.name}
                                      fallbackText={member.name}
                                      className="absolute inset-0 w-full h-full object-cover object-top"
                                    />
                                  </div>
                                  <div className="p-3.5 flex-1 flex flex-col justify-center">
                                    <h4 className="text-sm font-extrabold text-[#212529]">
                                      {member.name}
                                    </h4>
                                    <div className="text-xs font-semibold text-[#DA2128] mt-1">
                                      {member.role}
                                    </div>
                                  </div>
                                </article>
                              </div>
                            ))}
                        </div>
                      </div>

                      {/* Bağlantı: 2. Kademeden 3. Kademeye */}
                      <div className="flex flex-col items-center">
                        <div className="w-0.5 h-7 sm:h-8 bg-[#DA2128]/35" />
                        <div className="lg:hidden text-[11px] font-bold text-[#DA2128] mb-3 px-3 py-1 rounded-lg bg-white border border-[#E9ECEF]">
                          Koordinatörlükler
                        </div>
                      </div>

                      {/* 3. Kademe: Koordinatörler */}
                      <div className="relative">
                        <div className="hidden lg:block absolute top-0 left-[10%] right-[10%] h-0.5 bg-[#DA2128]/35" />
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5">
                          {selectedCorporateModal.members
                            .filter((m) => m.tier === 3)
                            .map((member, idx) => (
                              <div key={idx} className="flex flex-col items-center">
                                <div className="hidden lg:block w-0.5 h-5 bg-[#DA2128]/35" />
                                <article className="w-full max-w-[230px] sm:max-w-none bg-white rounded-2xl border border-[#E9ECEF] shadow-sm overflow-hidden text-center h-full flex flex-col">
                                  <div className="relative w-full aspect-[4/5] shrink-0 overflow-hidden bg-[#F8F9FA] border-b border-[#E9ECEF]">
                                    <ResilientImage
                                      src={member.image || ''}
                                      fallbackSrc={member.fallbackImage}
                                      alt={member.name}
                                      fallbackText={member.name}
                                      className="absolute inset-0 w-full h-full object-cover object-top"
                                    />
                                  </div>
                                  <div className="p-3 flex-1 flex flex-col justify-center">
                                    <h4 className="text-[13px] font-extrabold text-[#212529] leading-snug">
                                      {member.name}
                                    </h4>
                                    <div className="text-[11px] font-semibold text-[#DA2128] mt-1 leading-snug">
                                      {member.role}
                                    </div>
                                  </div>
                                </article>
                              </div>
                            ))}
                        </div>
                      </div>

                      {/* Kademe seçilmemiş ek yöneticiler (varsa) */}
                      {selectedCorporateModal.members.some((m) => m.tier === undefined) && (
                        <div className="mt-6 pt-6 border-t border-[#E9ECEF] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5">
                          {selectedCorporateModal.members
                            .filter((m) => m.tier === undefined)
                            .map((member, idx) => (
                              <article
                                key={idx}
                                className="w-full max-w-[230px] sm:max-w-none mx-auto bg-white rounded-2xl border border-[#E9ECEF] shadow-sm overflow-hidden text-center h-full flex flex-col"
                              >
                                <div className="relative w-full aspect-[4/5] shrink-0 overflow-hidden bg-[#F8F9FA] border-b border-[#E9ECEF]">
                                  <ResilientImage
                                    src={member.image || ''}
                                    fallbackSrc={member.fallbackImage}
                                    alt={member.name}
                                    fallbackText={member.name}
                                    className="absolute inset-0 w-full h-full object-cover object-top"
                                  />
                                </div>
                                <div className="p-3 flex-1 flex flex-col justify-center">
                                  <h4 className="text-[13px] font-extrabold text-[#212529] leading-snug">
                                    {member.name}
                                  </h4>
                                  <div className="text-[11px] font-semibold text-[#DA2128] mt-1 leading-snug">
                                    {member.role}
                                  </div>
                                </div>
                              </article>
                            ))}
                        </div>
                      )}
                    </div>
                  ) : selectedCorporateModal.id === 'danisma-kurulu' ? (
                    <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
                      {selectedCorporateModal.members.map((member, idx) => (
                        <article
                          key={idx}
                          className="bg-white rounded-2xl border border-[#E9ECEF] overflow-hidden shadow-sm flex flex-col"
                        >
                          <div className="aspect-[4/3] bg-[#F8F9FA] border-b border-[#E9ECEF]">
                            <ResilientImage
                              src={member.image || ''}
                              fallbackSrc={member.fallbackImage}
                              alt={member.name}
                              fallbackText={member.name}
                              className="w-full h-full object-cover object-top"
                            />
                          </div>
                          <div className="p-5 sm:p-6 space-y-2.5 flex-1">
                            <h4 className="text-lg sm:text-xl font-extrabold text-[#212529]">
                              {member.name}
                            </h4>
                            <div className="text-xs sm:text-sm font-bold text-[#DA2128] leading-snug">
                              {member.role}
                            </div>
                            {member.bio && member.bio.length > 0 && (
                              <div className="pt-2 space-y-2 text-sm text-[#495057] leading-relaxed">
                                {member.bio.map((paragraph, pIdx) => (
                                  <p key={pIdx}>{paragraph}</p>
                                ))}
                              </div>
                            )}
                          </div>
                        </article>
                      ))}
                    </div>
                  ) : selectedCorporateModal.id === 'yonetim-kurulu' ||
                    selectedCorporateModal.members.some((m) => m.bio && m.bio.length > 0) ? (
                    <div className="mt-6 space-y-6">
                      {selectedCorporateModal.members.map((member, idx) => (
                        <article
                          key={idx}
                          className="bg-white rounded-2xl border border-[#E9ECEF] overflow-hidden shadow-sm grid grid-cols-1 md:grid-cols-12 items-stretch"
                        >
                          <div className="md:col-span-4 relative aspect-[4/5] md:aspect-auto md:min-h-[320px] overflow-hidden bg-[#F8F9FA] border-b md:border-b-0 md:border-r border-[#E9ECEF]">
                            <ResilientImage
                              src={member.image || ''}
                              fallbackSrc={member.fallbackImage}
                              alt={member.name}
                              fallbackText={member.name}
                              className="absolute inset-0 w-full h-full object-cover object-top"
                            />
                          </div>

                          <div className="md:col-span-8 p-6 sm:p-7 flex flex-col justify-center space-y-4">
                            <div>
                              <div className="text-xs font-bold text-[#DA2128] tracking-wide">
                                {member.role}
                              </div>
                              <h4 className="text-xl sm:text-2xl font-extrabold text-[#212529] mt-1">
                                {member.name}
                              </h4>
                              {member.sectionTitle && (
                                <h5 className="text-sm sm:text-base font-bold text-[#212529] mt-3 pt-3 border-t border-[#E9ECEF]">
                                  {member.sectionTitle}
                                </h5>
                              )}
                            </div>

                            {member.bio && member.bio.length > 0 && (
                              <div className="space-y-3 text-sm sm:text-[15px] text-[#495057] leading-[1.72]">
                                {member.bio.map((paragraph, pIdx) => (
                                  <p key={pIdx}>{paragraph}</p>
                                ))}
                              </div>
                            )}

                            {member.books && member.books.length > 0 && (
                              <div className="pt-4 border-t border-[#E9ECEF]">
                                <div className="text-xs font-bold text-[#DA2128] mb-2.5 flex items-center gap-1.5">
                                  <BookOpen className="w-4 h-4" />
                                  <span>{member.booksTitle || 'Yayımlanan Kitapları'}</span>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                  {member.books.map((book, bIdx) => (
                                    <div
                                      key={bIdx}
                                      className="px-3.5 py-2 rounded-xl bg-[#F8F9FA] border border-[#E9ECEF] text-xs sm:text-sm font-semibold text-[#212529] tabular-nums"
                                    >
                                      {book}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </article>
                      ))}
                    </div>
                  ) : (
                    <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {selectedCorporateModal.members.map((member, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-3.5 p-3.5 rounded-2xl border border-[#E9ECEF] bg-white shadow-sm"
                        >
                          <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-[#E9ECEF]">
                            <ResilientImage
                              src={member.image || ''}
                              fallbackSrc={member.fallbackImage}
                              alt={member.name}
                              fallbackText={member.name}
                              compact
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div>
                            <div className="text-sm font-bold text-[#212529]">{member.name}</div>
                            <div className="text-xs text-[#DA2128] font-semibold mt-0.5">
                              {member.role}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )
                )}
              </>
            )}

            <div className="mt-6 pt-4 border-t border-[#E9ECEF] flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedCorporateModal(null)}
                className="px-5 py-2.5 rounded-xl bg-[#DA2128] hover:bg-[#B0171D] text-white text-sm font-bold transition-colors cursor-pointer"
              >
                Kapat
              </button>
            </div>
          </div>
        </div>
      )}

      {/* EĞİTİM DETAY MODALI */}
      {selectedEducationModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={() => setSelectedEducationModal(null)}
        >
          <div
            className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-[#E9ECEF] relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedEducationModal(null)}
              className="absolute top-5 right-5 p-2 rounded-xl text-[#495057] hover:bg-[#F8F9FA] cursor-pointer"
              aria-label="Kapat"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-xs font-bold text-[#DA2128] tracking-wide mb-2">
              {selectedEducationModal.eyebrow}
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#212529] pr-10">
              {selectedEducationModal.label}
            </h3>
            <p className="text-sm text-[#495057]/85 mt-1 mb-4">
              {selectedEducationModal.subtitle}
            </p>

            {/* Hızlı Geçiş Sekmeleri */}
            <div className="flex flex-wrap gap-1.5 mb-6 pb-4 border-b border-[#E9ECEF]">
              {activeEducationMenuItems.map((item) => {
                const active = item.id === selectedEducationModal.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedEducationModal(item)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer border whitespace-nowrap ${
                      active
                        ? 'bg-[#DA2128] text-white border-[#DA2128]'
                        : 'bg-[#F8F9FA] text-[#495057] border-[#E9ECEF] hover:text-[#212529]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Kapak Görseli */}
            <div className="relative rounded-2xl overflow-hidden border border-[#E9ECEF] h-52 sm:h-64 mb-6">
              <ResilientImage
                src={selectedEducationModal.image}
                fallbackSrc={selectedEducationModal.fallbackImage}
                alt={selectedEducationModal.label}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#16191D]/80 via-[#212529]/25 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6 text-white">
                <p className="text-xs font-bold text-[#FFD6D8]">
                  Okul Adı · Eğitim Yaklaşımı
                </p>
                <h4 className="text-xl sm:text-2xl font-extrabold text-white mt-1 [text-wrap:balance]">
                  {selectedEducationModal.label}
                </h4>
              </div>
            </div>

            {/* Ana Paragraflar */}
            <div className="space-y-4 text-[#495057] text-sm sm:text-[15px] leading-[1.78] bg-[#F8F9FA] p-5 sm:p-6 rounded-2xl border border-[#E9ECEF]">
              {selectedEducationModal.paragraphs.map((paragraph, pIdx) => (
                <p key={pIdx}>{paragraph}</p>
              ))}
            </div>

            {/* Vurgu Maddeleri (Varsa) */}
            {selectedEducationModal.bullets && selectedEducationModal.bullets.length > 0 && (
              <div className="mt-6 bg-white rounded-2xl border border-[#E9ECEF] p-5 sm:p-6 shadow-sm">
                {selectedEducationModal.bulletTitle && (
                  <h4 className="text-base sm:text-lg font-extrabold text-[#212529] mb-4">
                    {selectedEducationModal.bulletTitle}
                  </h4>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedEducationModal.bullets.map((bullet, bIdx) => (
                    <div
                      key={bIdx}
                      className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#F8F9FA] border border-[#E9ECEF] text-sm text-[#212529] font-medium leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#DA2128] shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Devam Paragrafları (Varsa) */}
            {selectedEducationModal.closingParagraphs &&
              selectedEducationModal.closingParagraphs.length > 0 && (
                <div className="mt-6 space-y-4 text-[#495057] text-sm sm:text-[15px] leading-[1.78] bg-white p-5 sm:p-6 rounded-2xl border border-[#E9ECEF] shadow-sm">
                  {selectedEducationModal.closingParagraphs.map((paragraph, cIdx) => (
                    <p key={cIdx}>{paragraph}</p>
                  ))}
                </div>
              )}

            {/* Çoklu Kartlar (Bütüncül Eğitim, Hayata Dokunma, Sınırsız Eğitim) */}
            {selectedEducationModal.cards && selectedEducationModal.cards.length > 0 && (
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                {selectedEducationModal.cards.map((card, cardIdx) => (
                  <article
                    key={cardIdx}
                    className="bg-white rounded-2xl border border-[#E9ECEF] p-5 sm:p-6 shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-2.5">
                        <span className="w-7 h-7 rounded-lg bg-[#DA2128]/10 text-[#DA2128] text-xs font-extrabold flex items-center justify-center tabular-nums">
                          0{cardIdx + 1}
                        </span>
                        <h4 className="text-base sm:text-lg font-extrabold text-[#212529]">
                          {card.title}
                        </h4>
                      </div>
                      <p className="text-sm text-[#495057] leading-relaxed">{card.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* Eğitim Kademe Kartları (İlkokul, Ortaokul, Lise) */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <article className="bg-white rounded-2xl border border-[#E9ECEF] p-5 sm:p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2.5">
                    <span className="w-7 h-7 rounded-lg bg-[#DA2128]/10 text-[#DA2128] text-xs font-extrabold flex items-center justify-center tabular-nums">
                      01
                    </span>
                    <h4 className="text-base sm:text-lg font-extrabold text-[#212529]">İlkokul</h4>
                  </div>
                  <p className="text-sm text-[#495057] leading-relaxed">
                    Okuma, yazma ve temel matematik becerilerini geliştiriyoruz.
                  </p>
                </div>
              </article>

              <article className="bg-white rounded-2xl border border-[#E9ECEF] p-5 sm:p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2.5">
                    <span className="w-7 h-7 rounded-lg bg-[#DA2128]/10 text-[#DA2128] text-xs font-extrabold flex items-center justify-center tabular-nums">
                      02
                    </span>
                    <h4 className="text-base sm:text-lg font-extrabold text-[#212529]">Ortaokul</h4>
                  </div>
                  <p className="text-sm text-[#495057] leading-relaxed">
                    Fen, matematik, dil ve sosyal bilimler alanlarında altyapı oluşturuyoruz.
                  </p>
                </div>
              </article>

              <article className="bg-white rounded-2xl border border-[#E9ECEF] p-5 sm:p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2.5">
                    <span className="w-7 h-7 rounded-lg bg-[#DA2128]/10 text-[#DA2128] text-xs font-extrabold flex items-center justify-center tabular-nums">
                      03
                    </span>
                    <h4 className="text-base sm:text-lg font-extrabold text-[#212529]">Lise</h4>
                  </div>
                  <p className="text-sm text-[#495057] leading-relaxed">
                    Üniversite sınavlarına hazırlık ve mesleki eğitim sunuyoruz.
                  </p>
                </div>
              </article>
            </div>

            {/* Bütüncül Eğitim Modeli Altında 4 Dönem Hızlı Geçiş Kartları */}
            {selectedEducationModal.id === 'hayat-denge-modeli' && (
              <div className="mt-6 bg-[#F8F9FA] rounded-2xl border border-[#E9ECEF] p-5 sm:p-6">
                <div className="text-xs font-bold text-[#DA2128] mb-1">
                  Gelişim Dönemleri
                </div>
                <h4 className="text-lg font-extrabold text-[#212529] mb-4">
                  Bütüncül Eğitim Modeli’nin Kademelere Göre Dönemleri
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeEducationMenuItems.slice(1, 5).map((phase) => (
                    <button
                      key={phase.id}
                      type="button"
                      onClick={() => setSelectedEducationModal(phase)}
                      className="text-left p-4 rounded-xl bg-white border border-[#E9ECEF] hover:border-[#DA2128]/40 transition-colors flex items-center justify-between gap-3 group cursor-pointer"
                    >
                      <div>
                        <div className="text-sm font-extrabold text-[#212529] group-hover:text-[#DA2128]">
                          {phase.label}
                        </div>
                        <div className="text-xs text-[#495057] mt-0.5">{phase.subtitle}</div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#DA2128] shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Rehberlik Alt Sekmeleri */}
            {selectedEducationModal.rehberlikTabs &&
              selectedEducationModal.rehberlikTabs.length > 0 && (() => {
                const activeRehberlik =
                  selectedEducationModal.rehberlikTabs.find((t) => t.id === rehberlikSubTab) ||
                  selectedEducationModal.rehberlikTabs[0];
                return (
                  <div className="mt-6 space-y-5">
                    <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F8F9FA] rounded-2xl border border-[#E9ECEF]">
                      {selectedEducationModal.rehberlikTabs.map((tab) => {
                        const active = tab.id === activeRehberlik.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setRehberlikSubTab(tab.id)}
                            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                              active
                                ? 'bg-white text-[#DA2128] shadow-sm border border-[#E9ECEF]'
                                : 'text-[#495057] hover:text-[#212529]'
                            }`}
                          >
                            {tab.title}
                          </button>
                        );
                      })}
                    </div>

                    <div className="bg-white rounded-2xl border border-[#E9ECEF] p-5 sm:p-6 shadow-sm space-y-4">
                      <div>
                        <div className="text-xs font-bold text-[#DA2128]">
                          {activeRehberlik.stageTag}
                        </div>
                        <h4 className="text-xl font-extrabold text-[#212529] mt-0.5">
                          {activeRehberlik.title}
                        </h4>
                      </div>

                      <div className="space-y-3 text-sm sm:text-[15px] text-[#495057] leading-[1.78]">
                        {activeRehberlik.paragraphs.map((p, idx) => (
                          <p key={idx}>{p}</p>
                        ))}
                      </div>

                      {activeRehberlik.focusPoints && activeRehberlik.focusPoints.length > 0 && (
                        <div className="bg-[#F8F9FA] rounded-xl border border-[#E9ECEF] p-4 sm:p-5">
                          {activeRehberlik.focusPointsTitle && (
                            <div className="text-sm font-extrabold text-[#212529] mb-3">
                              {activeRehberlik.focusPointsTitle}
                            </div>
                          )}
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {activeRehberlik.focusPoints.map((pt, ptIdx) => (
                              <li
                                key={ptIdx}
                                className="flex items-start gap-2 text-sm text-[#495057]"
                              >
                                <CheckCircle2 className="w-4 h-4 text-[#DA2128] shrink-0 mt-0.5" />
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {activeRehberlik.closingParagraphs &&
                        activeRehberlik.closingParagraphs.length > 0 && (
                          <div className="space-y-3 text-sm sm:text-[15px] text-[#495057] leading-[1.78] pt-2 border-t border-[#E9ECEF]">
                            {activeRehberlik.closingParagraphs.map((p, idx) => (
                              <p key={idx}>{p}</p>
                            ))}
                          </div>
                        )}
                    </div>
                  </div>
                );
              })()}

            <div className="mt-6 pt-4 border-t border-[#E9ECEF] flex items-center justify-between gap-3">
              <a
                href={siteConfig.bilgiAlUrl}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-xl bg-[#F8F9FA] hover:bg-[#E9ECEF] border border-[#E9ECEF] text-[#212529] text-sm font-bold transition-colors inline-flex items-center gap-2"
              >
                <span>Ön Kayıt / Bilgi Al</span>
                <ExternalLink className="w-4 h-4 text-[#DA2128]" />
              </a>
              <button
                type="button"
                onClick={() => setSelectedEducationModal(null)}
                className="px-5 py-2.5 rounded-xl bg-[#DA2128] hover:bg-[#B0171D] text-white text-sm font-bold transition-colors cursor-pointer"
              >
                Kapat
              </button>
            </div>
          </div>
        </div>
      )}

      {/* BURSLAR DETAY MODALI */}
      {selectedScholarshipModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={() => setSelectedScholarshipModal(null)}
        >
          <div
            className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-[#E9ECEF] relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedScholarshipModal(null)}
              className="absolute top-5 right-5 p-2 rounded-xl text-[#495057] hover:bg-[#F8F9FA] cursor-pointer"
              aria-label="Kapat"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-xs font-bold text-[#DA2128] tracking-wide mb-2">
              {selectedScholarshipModal.eyebrow}
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#212529] pr-10">
              {selectedScholarshipModal.title}
            </h3>
            <p className="text-sm text-[#495057]/85 mt-1 mb-4">
              {selectedScholarshipModal.subtitle}
            </p>

            {/* Hızlı Geçiş Sekmeleri */}
            <div className="flex flex-wrap gap-1.5 mb-6 pb-4 border-b border-[#E9ECEF]">
              {SCHOLARSHIP_ITEMS.map((item) => {
                const active = item.id === selectedScholarshipModal.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedScholarshipModal(item)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer border whitespace-nowrap ${
                      active
                        ? 'bg-[#DA2128] text-white border-[#DA2128]'
                        : 'bg-[#F8F9FA] text-[#495057] border-[#E9ECEF] hover:text-[#212529]'
                    }`}
                  >
                    {item.title}
                  </button>
                );
              })}
            </div>

            {/* Kapak Görseli */}
            <div className="relative rounded-2xl overflow-hidden border border-[#E9ECEF] h-52 sm:h-64 mb-6">
              <ResilientImage
                src={selectedScholarshipModal.image}
                fallbackSrc={selectedScholarshipModal.fallbackImage}
                alt={selectedScholarshipModal.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#16191D]/80 via-[#212529]/25 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white">
                <div>
                  <p className="text-xs font-bold text-[#FFD6D8]">
                    Okul Adı · Burs Olanakları
                  </p>
                  <h4 className="text-xl sm:text-2xl font-extrabold text-white mt-1 [text-wrap:balance]">
                    {selectedScholarshipModal.title}
                  </h4>
                </div>
                {selectedScholarshipModal.applyUrl && (
                  <a
                    href={selectedScholarshipModal.applyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-2.5 rounded-xl bg-[#DA2128] hover:bg-[#B0171D] text-white text-sm font-bold inline-flex items-center gap-2 shadow-lg transition-colors shrink-0"
                  >
                    <span>{selectedScholarshipModal.applyLabel || 'Başvuru Yap'}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>

            {/* Açıklama Paragrafları */}
            <div className="space-y-4 text-[#495057] text-sm sm:text-[15px] leading-[1.78] bg-[#F8F9FA] p-5 sm:p-6 rounded-2xl border border-[#E9ECEF]">
              {selectedScholarshipModal.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {/* Sınav Bilgi Kartları (Bursluluk Sınavı) */}
            {selectedScholarshipModal.examInfoCards &&
              selectedScholarshipModal.examInfoCards.length > 0 && (
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {selectedScholarshipModal.examInfoCards.map((info, iIdx) => (
                    <div
                      key={iIdx}
                      className="p-4 rounded-2xl bg-white border border-[#E9ECEF] shadow-sm"
                    >
                      <div className="text-xs font-bold text-[#DA2128] mb-1">{info.label}</div>
                      <div className="text-sm font-extrabold text-[#212529] leading-snug tabular-nums">
                        {info.value}
                      </div>
                    </div>
                  ))}
                </div>
              )}

            {/* Bireysel Bursluluk Avantajları */}
            {selectedScholarshipModal.highlights &&
              selectedScholarshipModal.highlights.length > 0 && (
                <div className="mt-6 bg-white rounded-2xl border border-[#E9ECEF] p-5 sm:p-6 shadow-sm">
                  <h4 className="text-base sm:text-lg font-extrabold text-[#212529] mb-4">
                    Sınav ve Değerlendirme Özellikleri
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedScholarshipModal.highlights.map((h, hIdx) => (
                      <div
                        key={hIdx}
                        className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#F8F9FA] border border-[#E9ECEF] text-sm text-[#212529] font-medium"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#DA2128] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            {/* Bir Hayalim Var Ana Hedefler */}
            {selectedScholarshipModal.goals && selectedScholarshipModal.goals.length > 0 && (
              <div className="mt-6 bg-white rounded-2xl border border-[#E9ECEF] p-5 sm:p-6 shadow-sm">
                <h4 className="text-base sm:text-lg font-extrabold text-[#212529] mb-4">
                  {selectedScholarshipModal.goalsTitle || 'Ana Hedefler'}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedScholarshipModal.goals.map((g, gIdx) => (
                    <div
                      key={gIdx}
                      className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#F8F9FA] border border-[#E9ECEF] text-sm text-[#212529] font-medium"
                    >
                      <Award className="w-4 h-4 text-[#DA2128] shrink-0 mt-0.5" />
                      <span>{g}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Bir Hayalim Var Belge Grupları */}
            {selectedScholarshipModal.docGroups &&
              selectedScholarshipModal.docGroups.length > 0 && (
                <div className="mt-6 space-y-4">
                  <div>
                    <div className="text-xs font-bold text-[#DA2128]">Başvuru Alanları</div>
                    <h4 className="text-lg font-extrabold text-[#212529]">
                      Burs Türüne Göre Değerlendirme Belgeleri
                    </h4>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectedScholarshipModal.docGroups.map((group, dgIdx) => (
                      <article
                        key={dgIdx}
                        className="bg-white rounded-2xl border border-[#E9ECEF] p-5 shadow-sm"
                      >
                        <h5 className="text-sm sm:text-base font-extrabold text-[#212529] mb-3 flex items-center gap-2">
                          <span className="w-6 h-6 rounded-lg bg-[#DA2128]/10 text-[#DA2128] text-xs font-extrabold flex items-center justify-center tabular-nums">
                            0{dgIdx + 1}
                          </span>
                          <span>{group.category}</span>
                        </h5>
                        <ul className="space-y-2 text-sm text-[#495057]">
                          {group.items.map((doc, dIdx) => (
                            <li key={dIdx} className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-[#DA2128] shrink-0 mt-0.5" />
                              <span>{doc}</span>
                            </li>
                          ))}
                        </ul>
                      </article>
                    ))}
                  </div>
                  {selectedScholarshipModal.fileNote && (
                    <div className="p-4 rounded-xl bg-[#DA2128]/5 border border-[#DA2128]/20 text-xs sm:text-sm text-[#212529] font-medium">
                      {selectedScholarshipModal.fileNote}
                    </div>
                  )}
                </div>
              )}

            {/* Bir Hayalim Var Bursu Başvuru Formu */}
            {selectedScholarshipModal.hasBhvForm && (
              <div className="mt-6 bg-[#F8F9FA] rounded-2xl border border-[#E9ECEF] p-5 sm:p-6">
                <div className="mb-4">
                  <div className="text-xs font-bold text-[#DA2128]">Online Başvuru</div>
                  <h4 className="text-lg sm:text-xl font-extrabold text-[#212529]">
                    Bir Hayalim Var Bursu Başvuru Formu
                  </h4>
                </div>
                {bhvSubmitted ? (
                  <div className="bg-white rounded-2xl border border-[#E9ECEF] p-6 text-center space-y-2">
                    <CheckCircle2 className="w-10 h-10 text-[#198754] mx-auto" />
                    <h5 className="text-lg font-extrabold text-[#212529]">
                      Burs Başvurunuz Alındı
                    </h5>
                    <p className="text-sm text-[#495057]">
                      <strong>{bhvForm.campus}</strong> için <strong>{bhvForm.scholarshipType}</strong>{' '}
                      kapsamındaki ön başvurunuz burs değerlendirme kurulumuza iletilmiştir.
                    </p>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setBhvSubmitted(true);
                    }}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                  >
                    <div>
                      <label className="block text-xs font-bold text-[#212529] mb-1.5">
                        Öğrenci Adı Soyadı *
                      </label>
                      <input
                        type="text"
                        required
                        value={bhvForm.studentName}
                        onChange={(e) =>
                          setBhvForm((prev) => ({ ...prev, studentName: e.target.value }))
                        }
                        placeholder="Ad Soyad"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E9ECEF] text-sm focus:outline-none focus:border-[#DA2128]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#212529] mb-1.5">
                        Veli Adı Soyadı *
                      </label>
                      <input
                        type="text"
                        required
                        value={bhvForm.parentName}
                        onChange={(e) =>
                          setBhvForm((prev) => ({ ...prev, parentName: e.target.value }))
                        }
                        placeholder="Veli Ad Soyad"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E9ECEF] text-sm focus:outline-none focus:border-[#DA2128]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#212529] mb-1.5">
                        Öğrenci Telefon *
                      </label>
                      <input
                        type="tel"
                        required
                        value={bhvForm.studentPhone}
                        onChange={(e) =>
                          setBhvForm((prev) => ({ ...prev, studentPhone: e.target.value }))
                        }
                        placeholder="05XX XXX XX XX"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E9ECEF] text-sm focus:outline-none focus:border-[#DA2128]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#212529] mb-1.5">
                        Veli Telefon *
                      </label>
                      <input
                        type="tel"
                        required
                        value={bhvForm.parentPhone}
                        onChange={(e) =>
                          setBhvForm((prev) => ({ ...prev, parentPhone: e.target.value }))
                        }
                        placeholder="05XX XXX XX XX"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E9ECEF] text-sm focus:outline-none focus:border-[#DA2128]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#212529] mb-1.5">
                        Kampüs Seçiniz *
                      </label>
                      <select
                        value={bhvForm.campus}
                        onChange={(e) =>
                          setBhvForm((prev) => ({ ...prev, campus: e.target.value }))
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E9ECEF] text-sm focus:outline-none focus:border-[#DA2128]"
                      >
                        {['Merkez Kampüs', 'İkinci Kampüs', 'Üçüncü Kampüs'].map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#212529] mb-1.5">
                        Başvuru Yapılacak Burs Türü *
                      </label>
                      <select
                        value={bhvForm.scholarshipType}
                        onChange={(e) =>
                          setBhvForm((prev) => ({ ...prev, scholarshipType: e.target.value }))
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E9ECEF] text-sm focus:outline-none focus:border-[#DA2128]"
                      >
                        {['Akademik Başarı', 'Yetenek', 'Proje', 'Yabancı Dil Becerisi'].map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-[#212529] mb-1.5">
                        Portfolyo / Belge Eki (JPEG, PNG, PDF, Word, Excel · Maks. 5 MB)
                      </label>
                      <label className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-white border border-dashed border-[#DA2128]/40 cursor-pointer hover:bg-[#F8F9FA]">
                        <span className="text-xs sm:text-sm text-[#495057]">
                          {bhvFileName || 'Dosya seçmek için tıklayın'}
                        </span>
                        <Upload className="w-4 h-4 text-[#DA2128] shrink-0" />
                        <input
                          type="file"
                          accept=".jpg,.jpeg,.png,.pdf,.doc,.docx,.xls,.xlsx"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) setBhvFileName(f.name);
                          }}
                          className="hidden"
                        />
                      </label>
                    </div>
                    <div className="sm:col-span-2 flex items-start gap-2">
                      <input
                        id="bhv-kvkk"
                        type="checkbox"
                        required
                        checked={bhvForm.kvkk}
                        onChange={(e) =>
                          setBhvForm((prev) => ({ ...prev, kvkk: e.target.checked }))
                        }
                        className="mt-1 accent-[#DA2128]"
                      />
                      <label htmlFor="bhv-kvkk" className="text-xs text-[#495057] leading-relaxed">
                        Kişisel verileriniz KVKK kanunu kapsamında güvenli bir şekilde kayıt edilecek
                        ve üçüncü şahıslarla paylaşılmayacaktır.
                      </label>
                    </div>
                    <div className="sm:col-span-2 flex justify-end">
                      <button
                        type="submit"
                        className="px-6 py-2.5 rounded-xl bg-[#DA2128] hover:bg-[#B0171D] text-white text-sm font-bold transition-colors cursor-pointer"
                      >
                        Başvuruyu Gönder
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}

            <div className="mt-6 pt-4 border-t border-[#E9ECEF] flex flex-wrap items-center justify-between gap-3">
              {selectedScholarshipModal.applyUrl ? (
                <a
                  href={selectedScholarshipModal.applyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-[#DA2128] hover:bg-[#B0171D] text-white text-sm font-bold transition-colors inline-flex items-center gap-2"
                >
                  <span>{selectedScholarshipModal.applyLabel || 'Başvuru Yap'}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              ) : (
                <span className="text-xs text-[#495057]">
                  Detaylı bilgi için çağrı merkezimiz: {siteConfig.callCenterDisplay}
                </span>
              )}
              <button
                type="button"
                onClick={() => setSelectedScholarshipModal(null)}
                className="px-5 py-2.5 rounded-xl bg-[#F8F9FA] hover:bg-[#E9ECEF] border border-[#E9ECEF] text-[#212529] text-sm font-bold transition-colors cursor-pointer"
              >
                Kapat
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PROJELER DETAY MODALI (AKTİF PROGRAM + GALERİ SEKMELERİ + GEÇMİŞ ETKİNLİK DETAY SAYFASI) */}
      {selectedProjectModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={() => setSelectedProjectModal(null)}
        >
          <div
            className="bg-white rounded-3xl w-full max-w-5xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-[#E9ECEF] relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProjectModal(null)}
              className="absolute top-5 right-5 p-2 rounded-xl text-[#495057] hover:bg-[#F8F9FA] cursor-pointer"
              aria-label="Kapat"
            >
              <X className="w-5 h-5" />
            </button>

            {selectedPastEdition ? (
              /* GEÇMİŞ ETKİNLİK DETAY GÖRÜNÜMÜ */
              <div>
                <button
                  type="button"
                  onClick={() => setSelectedPastEdition(null)}
                  className="mb-4 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#F8F9FA] hover:bg-[#E9ECEF] border border-[#E9ECEF] text-xs sm:text-sm font-bold text-[#212529] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4 text-[#DA2128]" />
                  <span>{selectedProjectModal.label} Güncel Programına Dön</span>
                </button>

                <div className="text-xs font-bold text-[#DA2128] tracking-wide mb-1.5">
                  {selectedProjectModal.label} · {selectedPastEdition.badge} ({selectedPastEdition.year})
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#212529] pr-10">
                  {selectedPastEdition.title}
                </h3>
                <p className="text-sm text-[#495057]/85 mt-1 mb-5">
                  {selectedPastEdition.theme
                    ? `${selectedPastEdition.theme} · ${selectedPastEdition.venue}`
                    : `${selectedPastEdition.date} · ${selectedPastEdition.venue}`}
                </p>

                {/* Kapak Görseli */}
                <div className="relative rounded-2xl overflow-hidden border border-[#E9ECEF] h-52 sm:h-72 mb-6">
                  <ResilientImage
                    src={selectedPastEdition.image}
                    fallbackSrc={selectedPastEdition.fallbackImage}
                    alt={selectedPastEdition.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#16191D]/85 via-[#212529]/30 to-transparent" />
                  <div className="absolute bottom-5 left-6 right-6 text-white">
                    <span className="inline-block px-2.5 py-1 rounded-lg bg-[#DA2128] text-white text-xs font-bold mb-2 tabular-nums">
                      {selectedPastEdition.year} · Arşiv Raporu
                    </span>
                    <h4 className="text-xl sm:text-2xl font-extrabold text-white [text-wrap:balance]">
                      {selectedPastEdition.title}
                    </h4>
                  </div>
                </div>

                {/* Özet Metrikler */}
                {selectedPastEdition.metrics && selectedPastEdition.metrics.length > 0 && (
                  <div className="mb-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {selectedPastEdition.metrics.map((m, mIdx) => (
                      <div
                        key={mIdx}
                        className="p-3.5 rounded-2xl bg-[#F8F9FA] border border-[#E9ECEF]"
                      >
                        <div className="text-[11px] font-bold text-[#DA2128] mb-0.5">{m.label}</div>
                        <div className="text-sm font-extrabold text-[#212529] tabular-nums">
                          {m.value}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Geçmiş Program Sekmeleri: Neler Yapıldı? & Etkinlik Galerisi */}
                <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F8F9FA] rounded-2xl border border-[#E9ECEF] mb-6">
                  <button
                    type="button"
                    onClick={() => setPastSubTab('rapor')}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer inline-flex items-center gap-2 ${
                      pastSubTab === 'rapor'
                        ? 'bg-white text-[#DA2128] shadow-sm border border-[#E9ECEF]'
                        : 'text-[#495057] hover:text-[#212529]'
                    }`}
                  >
                    <FileText className="w-4 h-4" />
                    <span>Neler Yapıldı? (Detaylı Rapor)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPastSubTab('galeri')}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer inline-flex items-center gap-2 ${
                      pastSubTab === 'galeri'
                        ? 'bg-white text-[#DA2128] shadow-sm border border-[#E9ECEF]'
                        : 'text-[#495057] hover:text-[#212529]'
                    }`}
                  >
                    <Camera className="w-4 h-4" />
                    <span>Etkinlik Galerisi ({selectedPastEdition.gallery.length})</span>
                  </button>
                </div>

                {pastSubTab === 'rapor' ? (
                  <div className="space-y-6">
                    <div className="bg-[#F8F9FA] rounded-2xl border border-[#E9ECEF] p-5 sm:p-6 space-y-4">
                      <h4 className="text-base sm:text-lg font-extrabold text-[#212529]">
                        Program Özeti ve Gerçekleştirilen Çalışmalar
                      </h4>
                      <div className="space-y-3 text-sm sm:text-[15px] text-[#495057] leading-[1.78]">
                        <p>{selectedPastEdition.summary}</p>
                        {selectedPastEdition.details.map((para, dIdx) => (
                          <p key={dIdx}>{para}</p>
                        ))}
                      </div>
                    </div>

                    {selectedPastEdition.highlights.length > 0 && (
                      <div className="bg-white rounded-2xl border border-[#E9ECEF] p-5 sm:p-6 shadow-sm">
                        <h4 className="text-base sm:text-lg font-extrabold text-[#212529] mb-4">
                          Etkinlikten Öne Çıkan Başlıklar
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {selectedPastEdition.highlights.map((hl, hlIdx) => (
                            <div
                              key={hlIdx}
                              className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#F8F9FA] border border-[#E9ECEF] text-sm text-[#212529] font-medium"
                            >
                              <CheckCircle2 className="w-4 h-4 text-[#DA2128] shrink-0 mt-0.5" />
                              <span>{hl}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Rapor Altında Galeri Önizleme Şeridi */}
                    {selectedPastEdition.gallery.length > 0 && (
                      <div className="bg-white rounded-2xl border border-[#E9ECEF] p-5 sm:p-6 shadow-sm">
                        <div className="flex items-center justify-between gap-3 mb-4">
                          <div>
                            <div className="text-xs font-bold text-[#DA2128]">Etkinlik Kareleri</div>
                            <h4 className="text-base sm:text-lg font-extrabold text-[#212529]">
                              Fotoğraf Galerisi
                            </h4>
                          </div>
                          <button
                            type="button"
                            onClick={() => setPastSubTab('galeri')}
                            className="text-xs font-bold text-[#DA2128] hover:underline inline-flex items-center gap-1 cursor-pointer"
                          >
                            <span>Tüm Galeriyi Gör</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                          {selectedPastEdition.gallery.map((photo) => (
                            <button
                              key={photo.id}
                              type="button"
                              onClick={() => setLightboxPhoto(photo)}
                              className="group text-left rounded-xl overflow-hidden border border-[#E9ECEF] bg-[#F8F9FA] hover:border-[#DA2128]/50 transition-colors cursor-pointer"
                            >
                              <div className="aspect-[16/10] overflow-hidden">
                                <ResilientImage
                                  src={photo.image}
                                  fallbackSrc={photo.fallbackImage}
                                  alt={photo.caption}
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                              </div>
                              <div className="p-3">
                                {photo.tag && (
                                  <div className="text-[11px] font-bold text-[#DA2128] mb-0.5">
                                    {photo.tag}
                                  </div>
                                )}
                                <p className="text-xs text-[#495057] line-clamp-2">{photo.caption}</p>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  /* GEÇMİŞ PROGRAM GALERİ SEKMESİ */
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {selectedPastEdition.gallery.map((photo) => (
                      <button
                        key={photo.id}
                        type="button"
                        onClick={() => setLightboxPhoto(photo)}
                        className="group text-left bg-white rounded-2xl border border-[#E9ECEF] overflow-hidden shadow-sm hover:border-[#DA2128]/50 transition-all cursor-pointer flex flex-col"
                      >
                        <div className="aspect-[16/10] bg-[#F8F9FA] overflow-hidden border-b border-[#E9ECEF] relative">
                          <ResilientImage
                            src={photo.image}
                            fallbackSrc={photo.fallbackImage}
                            alt={photo.caption}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          {photo.tag && (
                            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#212529]/80 text-white text-[11px] font-bold">
                              {photo.tag}
                            </span>
                          )}
                        </div>
                        <div className="p-4">
                          <p className="text-sm font-semibold text-[#212529] leading-snug">
                            {photo.caption}
                          </p>
                          <span className="inline-block text-xs font-bold text-[#DA2128] mt-2">
                            Fotoğrafı Büyüt →
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                )}

                <div className="mt-6 pt-4 border-t border-[#E9ECEF] flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedPastEdition(null)}
                    className="px-5 py-2.5 rounded-xl bg-[#F8F9FA] hover:bg-[#E9ECEF] border border-[#E9ECEF] text-[#212529] text-sm font-bold transition-colors cursor-pointer inline-flex items-center gap-2"
                  >
                    <ArrowLeft className="w-4 h-4 text-[#DA2128]" />
                    <span>Güncel Programa Dön</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedProjectModal(null)}
                    className="px-5 py-2.5 rounded-xl bg-[#DA2128] hover:bg-[#B0171D] text-white text-sm font-bold transition-colors cursor-pointer"
                  >
                    Kapat
                  </button>
                </div>
              </div>
            ) : (
              /* AKTİF PROJE GÖRÜNÜMÜ */
              <>
                <div className="text-xs font-bold text-[#DA2128] tracking-wide mb-2">
                  {selectedProjectModal.eyebrow}
                </div>

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pr-10 mb-4">
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-[#212529]">
                      {selectedProjectModal.label}
                    </h3>
                    <p className="text-sm text-[#495057]/85 mt-1">
                      {selectedProjectModal.subtitle}
                    </p>
                  </div>
                  {selectedProjectModal.applyUrl && (
                    <a
                      href={selectedProjectModal.applyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-5 py-3 rounded-xl bg-[#DA2128] hover:bg-[#B0171D] text-white text-sm font-bold inline-flex items-center gap-2 shadow-md transition-colors shrink-0 self-start md:self-auto"
                    >
                      <span>{selectedProjectModal.applyLabel || 'Başvuru Yap'}</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>

                {/* Projeler veya Ulusal Yarışmalar Arası Hızlı Geçiş */}
                <div className="flex flex-wrap gap-1.5 mb-6 pb-4 border-b border-[#E9ECEF]">
                  {(NATIONAL_COMPETITION_ITEMS.some((c) => c.id === selectedProjectModal.id)
                    ? NATIONAL_COMPETITION_ITEMS
                    : PROJECT_ITEMS
                  ).map((item) => {
                    const active = item.id === selectedProjectModal.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedProjectModal(item)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer border whitespace-nowrap ${
                          active
                            ? 'bg-[#DA2128] text-white border-[#DA2128]'
                            : 'bg-[#F8F9FA] text-[#495057] border-[#E9ECEF] hover:text-[#212529]'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>

                {/* Kapak Görseli */}
                <div className="relative rounded-2xl overflow-hidden border border-[#E9ECEF] h-52 sm:h-72 mb-6">
                  <ResilientImage
                    src={selectedProjectModal.image}
                    fallbackSrc={selectedProjectModal.fallbackImage}
                    alt={selectedProjectModal.label}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#16191D]/85 via-[#212529]/30 to-transparent" />
                  <div className="absolute bottom-5 left-6 right-6 text-white">
                    {selectedProjectModal.eventMeta?.theme && (
                      <p className="text-xs font-bold text-[#FFD6D8]">
                        Tema: {selectedProjectModal.eventMeta.theme}
                      </p>
                    )}
                    <h4 className="text-xl sm:text-2xl font-extrabold text-white mt-1 [text-wrap:balance]">
                      {selectedProjectModal.subtitle}
                    </h4>
                  </div>
                </div>

                {/* Etkinlik İç Sekmeleri: Program Detayları, Etkinlik Galerisi, Geçmiş Programlar Arşivi */}
                <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F8F9FA] rounded-2xl border border-[#E9ECEF] mb-6">
                  <button
                    type="button"
                    onClick={() => setProjectSubTab('detay')}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer inline-flex items-center gap-2 ${
                      projectSubTab === 'detay'
                        ? 'bg-white text-[#DA2128] shadow-sm border border-[#E9ECEF]'
                        : 'text-[#495057] hover:text-[#212529]'
                    }`}
                  >
                    <FileText className="w-4 h-4" />
                    <span>Program Detayları</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setProjectSubTab('galeri')}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer inline-flex items-center gap-2 ${
                      projectSubTab === 'galeri'
                        ? 'bg-white text-[#DA2128] shadow-sm border border-[#E9ECEF]'
                        : 'text-[#495057] hover:text-[#212529]'
                    }`}
                  >
                    <Camera className="w-4 h-4" />
                    <span>Etkinlik Galerisi ({selectedProjectModal.gallery.length})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setProjectSubTab('arsiv')}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer inline-flex items-center gap-2 ${
                      projectSubTab === 'arsiv'
                        ? 'bg-white text-[#DA2128] shadow-sm border border-[#E9ECEF]'
                        : 'text-[#495057] hover:text-[#212529]'
                    }`}
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Geçmiş Programlar ({selectedProjectModal.pastPrograms.length})</span>
                  </button>
                </div>

                {projectSubTab === 'galeri' ? (
                  /* AKTİF PROGRAM GALERİ SEKMESİ */
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {selectedProjectModal.gallery.map((photo) => (
                        <button
                          key={photo.id}
                          type="button"
                          onClick={() => setLightboxPhoto(photo)}
                          className="group text-left bg-white rounded-2xl border border-[#E9ECEF] overflow-hidden shadow-sm hover:border-[#DA2128]/50 transition-all cursor-pointer flex flex-col"
                        >
                          <div className="aspect-[16/10] bg-[#F8F9FA] overflow-hidden border-b border-[#E9ECEF] relative">
                            <ResilientImage
                              src={photo.image}
                              fallbackSrc={photo.fallbackImage}
                              alt={photo.caption}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            {photo.tag && (
                              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#212529]/80 text-white text-[11px] font-bold">
                                {photo.tag}
                              </span>
                            )}
                          </div>
                          <div className="p-4">
                            <p className="text-sm font-semibold text-[#212529] leading-snug">
                              {photo.caption}
                            </p>
                            <span className="inline-block text-xs font-bold text-[#DA2128] mt-2">
                              Fotoğrafı Büyüt →
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : projectSubTab === 'arsiv' ? (
                  /* SADECE GEÇMİŞ PROGRAMLAR SEKMESİ */
                  <div className="space-y-4">
                    <div>
                      <div className="text-xs font-bold text-[#DA2128]">Arşiv & Geçmiş Yıllar</div>
                      <h4 className="text-lg sm:text-xl font-extrabold text-[#212529]">
                        {selectedProjectModal.pastProgramsTitle ||
                          'Geçmiş Programlar & Haber Arşivi'}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#495057] mt-1">
                        Geçmiş dönemde gerçekleştirilen etkinliklerin detaylarını ve fotoğraf
                        galerisini incelemek için kartların üzerine tıklayın.
                      </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {selectedProjectModal.pastPrograms.map((past) => (
                        <button
                          key={past.id}
                          type="button"
                          onClick={() => setSelectedPastEdition(past)}
                          className="group text-left bg-white rounded-2xl border border-[#E9ECEF] hover:border-[#DA2128]/45 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col cursor-pointer"
                        >
                          <div className="relative h-44 bg-[#F8F9FA] border-b border-[#E9ECEF] overflow-hidden w-full">
                            <ResilientImage
                              src={past.image}
                              fallbackSrc={past.fallbackImage}
                              alt={past.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#212529]/85 text-white text-[11px] font-bold tabular-nums">
                              {past.year} · {past.badge}
                            </div>
                          </div>
                          <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3 w-full">
                            <div>
                              <div className="text-xs font-semibold text-[#DA2128] tabular-nums">
                                {past.date} · {past.venue}
                              </div>
                              <h5 className="text-base font-extrabold text-[#212529] group-hover:text-[#DA2128] mt-1 leading-snug transition-colors">
                                {past.title}
                              </h5>
                              {past.theme && (
                                <div className="text-xs font-semibold text-[#495057] mt-1">
                                  Tema: {past.theme}
                                </div>
                              )}
                              <p className="text-sm text-[#495057] mt-2 leading-relaxed">
                                {past.summary}
                              </p>
                            </div>
                            <div className="pt-2 border-t border-[#E9ECEF] flex items-center justify-between text-xs font-bold text-[#DA2128]">
                              <span>Neler Yapıldı & Galeri ({past.gallery.length} Fotoğraf)</span>
                              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  /* PROGRAM DETAYLARI SEKMESİ (+ ALTTA HABER TARZI GEÇMİŞ PROGRAM KARTLARI) */
                  <>
                    {/* Etkinlik Bilgi Kartları (Tarih, Saat, Yer, Son Başvuru, Katılım) */}
                    {selectedProjectModal.eventMeta && (
                      <div className="mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        {selectedProjectModal.eventMeta.date && (
                          <div className="p-3.5 rounded-2xl bg-[#F8F9FA] border border-[#E9ECEF]">
                            <div className="text-[11px] font-bold text-[#DA2128] flex items-center gap-1.5 mb-1">
                              <Calendar className="w-3.5 h-3.5" />
                              <span>Tarih</span>
                            </div>
                            <div className="text-xs sm:text-sm font-bold text-[#212529] tabular-nums">
                              {selectedProjectModal.eventMeta.date}
                            </div>
                            {selectedProjectModal.eventMeta.time && (
                              <div className="text-xs text-[#495057] mt-0.5 tabular-nums">
                                {selectedProjectModal.eventMeta.time}
                              </div>
                            )}
                          </div>
                        )}
                        {selectedProjectModal.eventMeta.venue && (
                          <div className="p-3.5 rounded-2xl bg-[#F8F9FA] border border-[#E9ECEF]">
                            <div className="text-[11px] font-bold text-[#DA2128] flex items-center gap-1.5 mb-1">
                              <MapPin className="w-3.5 h-3.5" />
                              <span>Yer / Platform</span>
                            </div>
                            <div className="text-xs sm:text-sm font-bold text-[#212529]">
                              {selectedProjectModal.eventMeta.venue}
                            </div>
                          </div>
                        )}
                        {selectedProjectModal.eventMeta.deadline && (
                          <div className="p-3.5 rounded-2xl bg-[#F8F9FA] border border-[#E9ECEF]">
                            <div className="text-[11px] font-bold text-[#DA2128] flex items-center gap-1.5 mb-1">
                              <Clock className="w-3.5 h-3.5" />
                              <span>Son Başvuru</span>
                            </div>
                            <div className="text-xs sm:text-sm font-bold text-[#212529] tabular-nums">
                              {selectedProjectModal.eventMeta.deadline}
                            </div>
                          </div>
                        )}
                        {selectedProjectModal.eventMeta.fee && (
                          <div className="p-3.5 rounded-2xl bg-[#F8F9FA] border border-[#E9ECEF]">
                            <div className="text-[11px] font-bold text-[#DA2128] flex items-center gap-1.5 mb-1">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>Katılım & Sertifika</span>
                            </div>
                            <div className="text-xs sm:text-sm font-bold text-[#212529]">
                              {selectedProjectModal.eventMeta.fee}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Proje İçerik Bölümleri */}
                    <div className="space-y-5">
                      {selectedProjectModal.sections.map((section, sIdx) => (
                        <section
                          key={sIdx}
                          className="bg-[#F8F9FA] rounded-2xl border border-[#E9ECEF] p-5 sm:p-6 space-y-3"
                        >
                          {section.heading && (
                            <h4 className="text-base sm:text-lg font-extrabold text-[#212529]">
                              {section.heading}
                            </h4>
                          )}
                          <div className="space-y-3 text-sm sm:text-[15px] text-[#495057] leading-[1.78]">
                            {section.paragraphs.map((p, pIdx) => (
                              <p key={pIdx}>{p}</p>
                            ))}
                          </div>
                          {section.bullets && section.bullets.length > 0 && (
                            <ul className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                              {section.bullets.map((b, bIdx) => (
                                <li
                                  key={bIdx}
                                  className="flex items-start gap-2 bg-white p-3 rounded-xl border border-[#E9ECEF] text-sm text-[#212529] font-medium"
                                >
                                  <CheckCircle2 className="w-4 h-4 text-[#DA2128] shrink-0 mt-0.5" />
                                  <span>{b}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </section>
                      ))}
                    </div>

                    {/* Konuşmacılar (Varsa) */}
                    {selectedProjectModal.speakers && selectedProjectModal.speakers.length > 0 && (
                      <div className="mt-6 bg-white rounded-2xl border border-[#E9ECEF] p-5 sm:p-6 shadow-sm">
                        <h4 className="text-base sm:text-lg font-extrabold text-[#212529] mb-4 flex items-center gap-2">
                          <Users className="w-5 h-5 text-[#DA2128]" />
                          <span>{selectedProjectModal.speakersTitle || 'Konuşmacılar'}</span>
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                          {selectedProjectModal.speakers.map((speaker, spIdx) => (
                            <div
                              key={spIdx}
                              className="px-3.5 py-2.5 rounded-xl bg-[#F8F9FA] border border-[#E9ECEF] text-xs sm:text-sm font-semibold text-[#212529]"
                            >
                              {speaker}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Başvuru Çağrısı (PDR, Erken Çocukluk ve ÖYP için belirgin) */}
                    {selectedProjectModal.applyUrl && (
                      <div className="mt-6 p-5 sm:p-6 rounded-2xl bg-[#DA2128]/5 border border-[#DA2128]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <div className="text-xs font-bold text-[#DA2128]">
                            Online Kayıt ve Başvuru
                          </div>
                          <h4 className="text-base sm:text-lg font-extrabold text-[#212529] mt-0.5">
                            {selectedProjectModal.label} Başvuruları Açık
                          </h4>
                          <p className="text-xs sm:text-sm text-[#495057] mt-1">
                            Başvuru formuna geçerek kaydınızı hızlıca tamamlayabilirsiniz.
                          </p>
                        </div>
                        <a
                          href={selectedProjectModal.applyUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="px-6 py-3 rounded-xl bg-[#DA2128] hover:bg-[#B0171D] text-white text-sm font-bold inline-flex items-center justify-center gap-2 shadow-sm transition-colors shrink-0"
                        >
                          <span>{selectedProjectModal.applyLabel || 'Başvuru Yap'}</span>
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>
                    )}

                    {/* ALTTA: GEÇMİŞ PROGRAMLAR / HABER ARŞİVİ (TIKLANABİLİR KARTLAR) */}
                    {selectedProjectModal.pastPrograms &&
                      selectedProjectModal.pastPrograms.length > 0 && (
                        <div className="mt-8 pt-6 border-t border-[#E9ECEF]">
                          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-4">
                            <div>
                              <div className="text-xs font-bold text-[#DA2128]">
                                Arşiv & Geçmiş Yıllar
                              </div>
                              <h4 className="text-lg sm:text-xl font-extrabold text-[#212529]">
                                {selectedProjectModal.pastProgramsTitle ||
                                  'Geçmiş Programlar & Haber Arşivi'}
                              </h4>
                            </div>
                            <span className="text-xs text-[#495057]">
                              Detaylar ve galeri için karta tıklayın
                            </span>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {selectedProjectModal.pastPrograms.map((past) => (
                              <button
                                key={past.id}
                                type="button"
                                onClick={() => setSelectedPastEdition(past)}
                                className="group text-left bg-white rounded-2xl border border-[#E9ECEF] hover:border-[#DA2128]/45 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col cursor-pointer"
                              >
                                <div className="relative h-40 bg-[#F8F9FA] border-b border-[#E9ECEF] overflow-hidden w-full">
                                  <ResilientImage
                                    src={past.image}
                                    fallbackSrc={past.fallbackImage}
                                    alt={past.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                  />
                                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#212529]/85 text-white text-[11px] font-bold tabular-nums">
                                    {past.year} · {past.badge}
                                  </div>
                                </div>
                                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3 w-full">
                                  <div>
                                    <div className="text-xs font-semibold text-[#DA2128] tabular-nums">
                                      {past.date} · {past.venue}
                                    </div>
                                    <h5 className="text-base font-extrabold text-[#212529] group-hover:text-[#DA2128] mt-1 leading-snug transition-colors">
                                      {past.title}
                                    </h5>
                                    {past.theme && (
                                      <div className="text-xs font-semibold text-[#495057] mt-1">
                                        Tema: {past.theme}
                                      </div>
                                    )}
                                    <p className="text-sm text-[#495057] mt-2 leading-relaxed">
                                      {past.summary}
                                    </p>
                                  </div>
                                  <div className="pt-2 border-t border-[#E9ECEF] flex items-center justify-between text-xs font-bold text-[#DA2128]">
                                    <span>
                                      Neler Yapıldı & Galeri ({past.gallery.length} Fotoğraf)
                                    </span>
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                  </div>
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                  </>
                )}

                <div className="mt-6 pt-4 border-t border-[#E9ECEF] flex items-center justify-between gap-3">
                  {selectedProjectModal.applyUrl ? (
                    <a
                      href={selectedProjectModal.applyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-5 py-2.5 rounded-xl bg-[#DA2128] hover:bg-[#B0171D] text-white text-sm font-bold transition-colors inline-flex items-center gap-2"
                    >
                      <span>{selectedProjectModal.applyLabel || 'Başvuru Yap'}</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  ) : (
                    <span className="text-xs text-[#495057]">
                      Okul Adı · Akademik ve Sosyal Projeler
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedProjectModal(null)}
                    className="px-5 py-2.5 rounded-xl bg-[#F8F9FA] hover:bg-[#E9ECEF] border border-[#E9ECEF] text-[#212529] text-sm font-bold transition-colors cursor-pointer"
                  >
                    Kapat
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* GALERİ FOTOĞRAF BÜYÜTME (LIGHTBOX) MODALI */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-[#E9ECEF]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-xl bg-black/60 hover:bg-black/80 text-white cursor-pointer"
              aria-label="Fotoğrafı Kapat"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="aspect-[16/10] bg-[#16191D]">
              <ResilientImage
                src={lightboxPhoto.image}
                fallbackSrc={lightboxPhoto.fallbackImage}
                alt={lightboxPhoto.caption}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="p-4 sm:p-5 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                {lightboxPhoto.tag && (
                  <div className="text-xs font-bold text-[#DA2128]">{lightboxPhoto.tag}</div>
                )}
                <p className="text-sm sm:text-base font-bold text-[#212529] mt-0.5">
                  {lightboxPhoto.caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                className="px-4 py-2 rounded-xl bg-[#F8F9FA] hover:bg-[#E9ECEF] border border-[#E9ECEF] text-xs font-bold text-[#212529] self-start sm:self-auto cursor-pointer shrink-0"
              >
                Kapat
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TOPLUMA FAYDA HAREKETİ DETAY MODALI */}
      {selectedCommunityModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={() => setSelectedCommunityModal(null)}
        >
          <div
            className="bg-white rounded-3xl w-full max-w-5xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-[#E9ECEF] relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedCommunityModal(null)}
              className="absolute top-5 right-5 p-2 rounded-xl text-[#495057] hover:bg-[#F8F9FA] cursor-pointer"
              aria-label="Kapat"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-xs font-bold text-[#DA2128] tracking-wide mb-2">
              {selectedCommunityModal.eyebrow}
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#212529] pr-10">
              {selectedCommunityModal.title}
            </h3>
            <p className="text-sm text-[#495057]/85 mt-1 mb-5">
              {selectedCommunityModal.subtitle}
            </p>

            {/* Alt Programlar Arası Hızlı Geçiş */}
            <div className="flex flex-wrap gap-1.5 mb-6 pb-4 border-b border-[#E9ECEF]">
              {COMMUNITY_PROGRAMS.map((prog) => {
                const active = prog.id === selectedCommunityModal.id;
                return (
                  <button
                    key={prog.id}
                    type="button"
                    onClick={() => setSelectedCommunityModal(prog)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer border whitespace-nowrap ${
                      active
                        ? 'bg-[#DA2128] text-white border-[#DA2128]'
                        : 'bg-[#F8F9FA] text-[#495057] border-[#E9ECEF] hover:text-[#212529]'
                    }`}
                  >
                    {prog.title}
                  </button>
                );
              })}
            </div>

            {/* Kapak Görseli */}
            <div className="relative rounded-2xl overflow-hidden border border-[#E9ECEF] h-48 sm:h-64 mb-6">
              <ResilientImage
                src={selectedCommunityModal.image}
                alt={selectedCommunityModal.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#16191D]/85 via-[#212529]/30 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6 text-white">
                <span className="inline-block px-2.5 py-1 rounded-lg bg-[#DA2128] text-white text-xs font-bold mb-2">
                  {selectedCommunityModal.badge}
                </span>
                <h4 className="text-xl sm:text-2xl font-extrabold text-white [text-wrap:balance]">
                  {selectedCommunityModal.subtitle}
                </h4>
              </div>
            </div>

            {/* İçerik Bölümleri */}
            <div className="space-y-5">
              {selectedCommunityModal.sections.map((section, sIdx) => (
                <div
                  key={sIdx}
                  className="bg-[#F8F9FA] rounded-2xl border border-[#E9ECEF] p-5 sm:p-6 space-y-3"
                >
                  {section.heading && (
                    <h4 className="text-base sm:text-lg font-extrabold text-[#212529]">
                      {section.heading}
                    </h4>
                  )}
                  {section.paragraphs &&
                    section.paragraphs.map((para, pIdx) => (
                      <p
                        key={pIdx}
                        className="text-sm sm:text-[15px] text-[#495057] leading-[1.78]"
                      >
                        {para}
                      </p>
                    ))}
                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="space-y-2 pt-1">
                      {section.bullets.map((b, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-2.5 text-sm text-[#212529] leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#DA2128] shrink-0 mt-1" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}

              {/* Karşılaştırma Tablosu (Akran Nezaketi) */}
              {selectedCommunityModal.comparison && (
                <div className="bg-white rounded-2xl border border-[#E9ECEF] p-5 sm:p-6 shadow-sm">
                  <h4 className="text-base sm:text-lg font-extrabold text-[#212529] mb-4">
                    {selectedCommunityModal.comparison.title}
                  </h4>
                  <div className="overflow-hidden rounded-xl border border-[#E9ECEF]">
                    <div className="grid grid-cols-2 bg-[#F8F9FA] border-b border-[#E9ECEF] text-xs sm:text-sm font-extrabold">
                      <div className="p-3.5 text-emerald-700 border-r border-[#E9ECEF]">
                        {selectedCommunityModal.comparison.positiveHeader}
                      </div>
                      <div className="p-3.5 text-[#DA2128]">
                        {selectedCommunityModal.comparison.negativeHeader}
                      </div>
                    </div>
                    {selectedCommunityModal.comparison.rows.map((row, rIdx) => (
                      <div
                        key={rIdx}
                        className="grid grid-cols-2 border-b last:border-b-0 border-[#E9ECEF] text-xs sm:text-sm"
                      >
                        <div className="p-3.5 text-[#212529] border-r border-[#E9ECEF] bg-emerald-50/30">
                          {row.positive}
                        </div>
                        <div className="p-3.5 text-[#495057]">{row.negative}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Kulüpler Öğrenci Kulüpleri Kademelere Göre Kulüp Rehberi */}
              {selectedCommunityModal.clubStages &&
                selectedCommunityModal.clubStages.length > 0 && (
                  <div className="bg-white rounded-2xl border border-[#E9ECEF] p-5 sm:p-6 shadow-sm space-y-5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <div className="text-xs font-bold text-[#DA2128]">
                          Kademelere Göre Kulüp Seçkisi
                        </div>
                        <h4 className="text-base sm:text-lg font-extrabold text-[#212529]">
                          Öğrenci Kulüpleri Kataloğu
                        </h4>
                      </div>
                      <div className="flex flex-wrap gap-1.5 bg-[#F8F9FA] p-1 rounded-xl border border-[#E9ECEF]">
                        {selectedCommunityModal.clubStages.map((stage) => {
                          const active = stage.id === clubStageTab;
                          return (
                            <button
                              key={stage.id}
                              type="button"
                              onClick={() => setClubStageTab(stage.id)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                                active
                                  ? 'bg-[#DA2128] text-white shadow-sm'
                                  : 'text-[#495057] hover:text-[#212529]'
                              }`}
                            >
                              {stage.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {(
                        selectedCommunityModal.clubStages.find(
                          (s) => s.id === clubStageTab
                        ) || selectedCommunityModal.clubStages[0]
                      ).clubs.map((club, cIdx) => (
                        <div
                          key={cIdx}
                          className="p-4 rounded-xl bg-[#F8F9FA] border border-[#E9ECEF]"
                        >
                          <div className="text-sm font-extrabold text-[#212529] flex items-center gap-2">
                            <Sparkles className="w-4 h-4 text-[#DA2128] shrink-0" />
                            <span>{club.name}</span>
                          </div>
                          {club.description && (
                            <p className="text-xs text-[#495057] mt-1.5 leading-relaxed">
                              {club.description}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              {selectedCommunityModal.closingQuote && (
                <div className="p-5 rounded-2xl bg-[#DA2128]/5 border border-[#DA2128]/20 text-sm sm:text-[15px] font-semibold text-[#212529] leading-relaxed">
                  “{selectedCommunityModal.closingQuote}”
                </div>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-[#E9ECEF] flex flex-wrap items-center justify-between gap-3">
              {selectedCommunityModal.id === 'toplum-oyp' ? (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCommunityModal(null);
                    openHrModal();
                  }}
                  className="px-5 py-2.5 rounded-xl bg-[#DA2128] hover:bg-[#B0171D] text-white text-sm font-bold transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>ÖYP / Öğretmen Başvurusu Yap</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <a
                  href={siteConfig.bilgiAlUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-[#212529] hover:bg-[#DA2128] text-white text-sm font-bold transition-colors inline-flex items-center gap-2"
                >
                  <span>Program Hakkında Bilgi Al</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
              <button
                type="button"
                onClick={() => setSelectedCommunityModal(null)}
                className="px-5 py-2.5 rounded-xl bg-[#F8F9FA] hover:bg-[#E9ECEF] border border-[#E9ECEF] text-[#212529] text-sm font-bold transition-colors cursor-pointer"
              >
                Kapat
              </button>
            </div>
          </div>
        </div>
      )}

      {previewPdf && (
        <PdfPreviewModal
          url={previewPdf.url}
          title={previewPdf.title}
          onClose={() => setPreviewPdf(null)}
        />
      )}

      <SitePopup place="home" />
    </div>
  );
}
