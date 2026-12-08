import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  ExternalLink,
  FileText,
  FolderKanban,
  Globe,
  GraduationCap,
  HeartHandshake,
  Instagram,
  Landmark,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import {
  DEFAULT_CORPORATE_ITEMS,
  getDefaultCampusAnnouncements,
  getDefaultCampusSite,
  subscribeCampusAnnouncements,
  subscribeCampusCorporateItems,
  subscribeCampusProjects,
  subscribeCampusSite,
  subscribeCampusSlides,
  subscribeCampusTeamMembers,
} from '../lib/cmsService';
import { getMediaIdFromUrl } from '../lib/mediaService';
import {
  sanitizeHref,
  sanitizeMediaUrl,
  type CampusAnnouncement,
  type CampusCorporateItem,
  type CampusProject,
  type CampusSiteConfig,
  type CampusSlide,
  type CampusTeamMember,
  type CmsCampus,
  type CmsCorporateItem,
  type SiteConfig,
} from '../types/cms';
import { CmsImage, PdfPreviewModal } from './CmsMedia';
import { TeacherSlider } from './TeacherSlider';
import HeroSlider from './HeroSlider';
import ContactSection from './ContactSection';

interface CampusSiteProps {
  campus: CmsCampus;
  allCampuses: CmsCampus[];
  siteConfig: SiteConfig;
  corporateItems?: CmsCorporateItem[];
  onNavigateHome?: () => void;
  onSelectCampusRoute?: (campusId: string) => void;
}

export const CampusSite: React.FC<CampusSiteProps> = ({
  campus,
  allCampuses,
  siteConfig,
  corporateItems = DEFAULT_CORPORATE_ITEMS,
  onNavigateHome,
  onSelectCampusRoute,
}) => {
  const [campusSite, setCampusSite] = useState<CampusSiteConfig>(() =>
    getDefaultCampusSite(campus, siteConfig)
  );
  const [announcements, setAnnouncements] = useState<CampusAnnouncement[]>(() =>
    getDefaultCampusAnnouncements(campus)
  );
  const [campusSlides, setCampusSlides] = useState<CampusSlide[]>([]);
  const [campusCorporateItems, setCampusCorporateItems] = useState<CampusCorporateItem[]>([]);
  const [campusTeamMembers, setCampusTeamMembers] = useState<CampusTeamMember[]>([]);
  const [campusProjects, setCampusProjects] = useState<CampusProject[]>([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [kurumsalMenuOpen, setKurumsalMenuOpen] = useState(false);
  const [memberModal, setMemberModal] = useState<CmsCorporateItem | null>(null);
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<CampusAnnouncement | null>(null);
  const [selectedCorporatePage, setSelectedCorporatePage] = useState<CampusCorporateItem | null>(null);
  const [selectedProject, setSelectedProject] = useState<CampusProject | null>(null);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [previewPdf, setPreviewPdf] = useState<{ url: string; title?: string } | null>(null);


  const campusRef = useRef(campus);
  campusRef.current = campus;
  const siteConfigRef = useRef(siteConfig);
  siteConfigRef.current = siteConfig;

  useEffect(() => {
    const activeCampus = campusRef.current;
    const activeConfig = siteConfigRef.current;
    setCampusSite(getDefaultCampusSite(activeCampus, activeConfig));
    setAnnouncements(getDefaultCampusAnnouncements(activeCampus));
    setCampusSlides([]);
    setCampusCorporateItems([]);
    setCampusTeamMembers([]);
    setCampusProjects([]);
    setSelectedCorporatePage(null);
    setSelectedProject(null);

    const unsubSite = subscribeCampusSite(activeCampus, activeConfig, setCampusSite);
    const unsubNews = subscribeCampusAnnouncements(activeCampus, (items) => {
      setAnnouncements(items);
    });
    const unsubSlides = subscribeCampusSlides(activeCampus, (items) => {
      setCampusSlides(items);
    });
    const unsubCorp = subscribeCampusCorporateItems(activeCampus, (items) => {
      setCampusCorporateItems(items);
    });
    const unsubTeam = subscribeCampusTeamMembers(activeCampus, (items) => {
      setCampusTeamMembers(items);
    });
    const unsubProjects = subscribeCampusProjects(activeCampus, (items) => {
      setCampusProjects(items);
    });
    return () => {
      unsubSite();
      unsubNews();
      unsubSlides();
      unsubCorp();
      unsubTeam();
      unsubProjects();
    };
  }, [campus.id]);

  useEffect(() => {
    document.title = `${campus.name} | Okul Adı`;
  }, [campus.name]);

  const activeAnnouncements = useMemo(
    () => announcements.filter((a) => a.isActive),
    [announcements]
  );

  const activeCorporateItems = useMemo(
    () => campusCorporateItems.filter((item) => item.isActive),
    [campusCorporateItems]
  );

  const activeTeamMembers = useMemo(
    () => campusTeamMembers.filter((member) => member.isActive),
    [campusTeamMembers]
  );

  const activeProjects = useMemo(
    () => campusProjects.filter((project) => project.isActive),
    [campusProjects]
  );

  const boardOfDirectorsItem = useMemo<CmsCorporateItem | null>(() => {
    const fromCms = corporateItems.find((item) => item.id === 'yonetim-kurulu');
    if (fromCms && fromCms.isActive) return fromCms;
    if (fromCms && !fromCms.isActive) return null;
    return DEFAULT_CORPORATE_ITEMS.find((item) => item.id === 'yonetim-kurulu') || null;
  }, [corporateItems]);

  const findCorporate = (id: string): CmsCorporateItem | null => {
    const found = corporateItems.find((item) => item.id === id);
    if (found) return found.isActive ? found : null;
    return DEFAULT_CORPORATE_ITEMS.find((item) => item.id === id) || null;
  };
  const adminTeamItem = findCorporate('yonetim-kadrosu');
  const teachersItem = findCorporate('ogretmenlerimiz');

  const effectiveSlides = useMemo<CampusSlide[]>(() => {
    const active = campusSlides.filter((s) => s.isActive);
    if (active.length > 0) return active;
    return [
      {
        id: 'default-hero',
        campusId: campus.id,
        order: 0,
        isActive: true,
        eyebrow: `${campus.city} / ${campus.district} · ${campusSite.slogan}`,
        title: campusSite.heroTitle,
        highlight: '',
        subtitle: campusSite.heroSubtitle,
        image: sanitizeMediaUrl(campusSite.heroImage, campus.image),
        video: 'tanitim.mp4',
        mobileVideo: 'tanitim-mobil.mp4',
        ctaLabel: 'Kampüs Kayıt & Bilgi Formu',
        ctaHref: sanitizeHref(campusSite.bilgiAlUrl, siteConfig.bilgiAlUrl),
      },
      {
        id: 'banner-kayit',
        campusId: campus.id,
        order: 0,
        isActive: true,
        onlyImage: true,
        eyebrow: '',
        title: 'Kayıtlarımız Başladı',
        highlight: '',
        subtitle: '',
        image: '/src/assets/images/banner-kayit.svg',
        mobileImage: '/src/assets/images/banner-kayit-mobil.svg',
        ctaLabel: '',
        ctaHref: '',
      },
    ];
  }, [campusSlides, campus, campusSite, siteConfig.bilgiAlUrl]);


  const liveGalleryImages = useMemo(() => {
    const raw = [
      ...(campusSite.galleryImages || []),
      ...effectiveSlides.map((s) => s.image),
      ...activeAnnouncements.map((a) => a.image),
      ...activeProjects.map((p) => p.image),
      campusSite.heroImage,
      campus.image,
    ]
      .map((u) => sanitizeMediaUrl(u, ''))
      .filter(Boolean);
    return Array.from(new Set(raw));
  }, [
    campusSite.galleryImages,
    campusSite.heroImage,
    effectiveSlides,
    activeAnnouncements,
    activeProjects,
    campus.image,
  ]);

  const campusEmail = campus.email || 'ornek@alanadi.com';
  const cleanPhoneHref = `tel:${campus.phone.split('/')[0].replace(/[^0-9+]/g, '')}`;
  const cleanWhatsapp = (campusSite.whatsappPhone || '').replace(/[^0-9]/g, '');
  const whatsappUrl = `https://wa.me/${cleanWhatsapp.startsWith('90') ? cleanWhatsapp : `90${cleanWhatsapp.replace(/^0/, '')}`}`;

  const goHome = (e: React.MouseEvent) => {
    if (onNavigateHome) {
      e.preventDefault();
      onNavigateHome();
    }
  };

  const goToCampus = (e: React.MouseEvent, id: string) => {
    if (onSelectCampusRoute) {
      e.preventDefault();
      onSelectCampusRoute(id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#495057]">
      {/* 1. ÜST BİLGİ ÇUBUĞU */}
      <div className="bg-[#212529] text-white/90 text-xs border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-10 py-1.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="./"
              onClick={goHome}
              className="inline-flex items-center gap-1.5 text-white hover:text-[#FFD6D8] font-bold transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#DA2128]" />
              <span>Ana Site</span>
            </a>
            <span className="hidden sm:inline text-white/25">|</span>
            <a
              href={cleanPhoneHref}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-[#DA2128]" />
              <span>{campus.phone}</span>
            </a>
            <a
              href={`mailto:${campusEmail}`}
              className="hidden md:inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#DA2128]" />
              <span>{campusEmail}</span>
            </a>
          </div>
          <div className="flex items-center gap-3 text-white/80">
            <span className="hidden sm:inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#DA2128]" />
              <span>{campusSite.workingHours || siteConfig.workingHours}</span>
            </span>
          </div>
        </div>
      </div>

      {/* 2. DUYURU BANDI */}
      {campusSite.announcementBanner && (
        <div className="bg-[#DA2128] text-white text-xs sm:text-sm font-semibold py-2 px-4 text-center">
          <div className="max-w-7xl mx-auto flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4 shrink-0 text-white/90" />
            <span>{campusSite.announcementBanner}</span>
          </div>
        </div>
      )}

      {/* 3. KAMPÜS ANA NAVİGASYON */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <a href={`?kampus=${campus.id}`} className="flex items-center gap-3 shrink-0">
              <img
                src="/src/assets/images/logo.svg"
                alt={`Okul Adı ${campus.name}`}
                className="h-11 sm:h-12 w-auto object-contain"
              />
            </a>
            <div className="hidden sm:block pl-3 border-l border-gray-200 min-w-0">
              <div className="text-[10px] font-extrabold tracking-widest uppercase text-[#DA2128]">
                {campus.city} · {campus.district}
              </div>
              <div className="text-sm font-extrabold text-[#212529] truncate">{campus.name}</div>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-6 text-sm font-bold text-[#212529]">
            <div
              className="relative"
              onMouseEnter={() => setKurumsalMenuOpen(true)}
              onMouseLeave={() => setKurumsalMenuOpen(false)}
            >
              <button
                type="button"
                onClick={() => setKurumsalMenuOpen((prev) => !prev)}
                className="inline-flex items-center gap-1 py-2 hover:text-[#DA2128] transition-colors cursor-pointer"
              >
                <span>Kurumsal</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              {kurumsalMenuOpen && (
                <div className="absolute left-0 top-full w-64 bg-white rounded-2xl border border-gray-200 shadow-xl py-2 z-50">
                  <a
                    href="#hakkimizda"
                    onClick={() => setKurumsalMenuOpen(false)}
                    className="block px-4 py-2.5 text-xs font-bold text-[#212529] hover:bg-[#FFF5F5] hover:text-[#DA2128]"
                  >
                    Kampüs Hakkında & Müdür Mesajı
                  </a>
                  {boardOfDirectorsItem && (
                    <button
                      type="button"
                      onClick={() => {
                        setKurumsalMenuOpen(false);
                        setMemberModal(boardOfDirectorsItem);
                      }}
                      className="block w-full text-left px-4 py-2.5 text-xs font-bold text-[#212529] hover:bg-[#FFF5F5] hover:text-[#DA2128] cursor-pointer"
                    >
                      Genel Merkez Yönetim Kurulu
                    </button>
                  )}
                  {activeTeamMembers.length > 0 ? (
                    <a
                      href="#yonetim-ekibi"
                      onClick={() => setKurumsalMenuOpen(false)}
                      className="block w-full text-left px-4 py-2.5 text-xs font-bold text-[#212529] hover:bg-[#FFF5F5] hover:text-[#DA2128] cursor-pointer"
                    >
                      Yönetim Ekibimiz (İdari Kadromuz)
                    </a>
                  ) : (
                    adminTeamItem && (
                      <button
                        type="button"
                        onClick={() => {
                          setKurumsalMenuOpen(false);
                          setMemberModal(adminTeamItem);
                        }}
                        className="block w-full text-left px-4 py-2.5 text-xs font-bold text-[#212529] hover:bg-[#FFF5F5] hover:text-[#DA2128] cursor-pointer"
                      >
                        Yönetim Ekibimiz (İdari Kadromuz)
                      </button>
                    )
                  )}
                  {teachersItem && (
                    <a
                      href="#ogretmenlerimiz"
                      onClick={() => setKurumsalMenuOpen(false)}
                      className="block w-full text-left px-4 py-2.5 text-xs font-bold text-[#212529] hover:bg-[#FFF5F5] hover:text-[#DA2128] cursor-pointer"
                    >
                      Öğretmenlerimiz
                    </a>
                  )}
                  {activeCorporateItems.length > 0 && (
                    <div className="my-1.5 border-t border-gray-100 pt-1.5">
                      <div className="px-4 py-1 text-[10px] font-extrabold uppercase tracking-wider text-gray-400">
                        Kampüs Kurumsal Sayfaları
                      </div>
                      {activeCorporateItems.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setKurumsalMenuOpen(false);
                            setSelectedCorporatePage(item);
                          }}
                          className="w-full text-left px-4 py-2 text-xs font-bold text-[#212529] hover:bg-[#FFF5F5] hover:text-[#DA2128] cursor-pointer"
                        >
                          {item.title}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
            <a href="#kademeler" className="hover:text-[#DA2128] transition-colors">
              Kademeler
            </a>
            <a href="#projeler" className="hover:text-[#DA2128] transition-colors">
              Projeler
            </a>
            <a href="#duyurular" className="hover:text-[#DA2128] transition-colors">
              Haber & Duyurular
            </a>
            <a href="#galeri" className="hover:text-[#DA2128] transition-colors">
              Galeri
            </a>
            <a href="#iletisim" className="hover:text-[#DA2128] transition-colors">
              İletişim
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={sanitizeHref(campusSite.bilgiAlUrl, siteConfig.bilgiAlUrl)}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#DA2128] hover:bg-[#B0171D] text-white text-xs sm:text-sm font-bold shadow-md transition-colors whitespace-nowrap"
            >
              <span>Ön Kayıt / Bilgi Al</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Menüyü Aç"
              className="lg:hidden p-2.5 rounded-xl border border-gray-200 text-[#212529] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-200 bg-white px-4 py-4 space-y-1.5">
            {[
              { label: 'Hakkımızda', href: '#hakkimizda' },
              ...(activeTeamMembers.length > 0
                ? [{ label: 'Yönetim Ekibimiz (İdari Kadromuz)', href: '#yonetim-ekibi' }]
                : []),
              ...(teachersItem ? [{ label: 'Öğretmenlerimiz', href: '#ogretmenlerimiz' }] : []),
              { label: 'Kademeler & İmkanlar', href: '#kademeler' },
              { label: 'Projeler & Çalışmalar', href: '#projeler' },
              { label: 'Haber & Duyurular', href: '#duyurular' },
              { label: 'Galeri', href: '#galeri' },
              { label: 'İletişim & Konum', href: '#iletisim' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3.5 py-2.5 rounded-xl text-sm font-bold text-[#212529] hover:bg-[#F8F9FA]"
              >
                {item.label}
              </a>
            ))}
            {boardOfDirectorsItem && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setMemberModal(boardOfDirectorsItem);
                }}
                className="w-full text-left block px-3.5 py-2.5 rounded-xl text-sm font-bold text-[#212529] hover:bg-[#F8F9FA] cursor-pointer"
              >
                Genel Merkez Yönetim Kurulu
              </button>
            )}
            {activeTeamMembers.length === 0 && adminTeamItem && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setMemberModal(adminTeamItem);
                }}
                className="w-full text-left block px-3.5 py-2.5 rounded-xl text-sm font-bold text-[#212529] hover:bg-[#F8F9FA] cursor-pointer"
              >
                Yönetim Ekibimiz (İdari Kadromuz)
              </button>
            )}
            {activeCorporateItems.length > 0 && (
              <div className="pt-2 mt-2 border-t border-gray-100 space-y-1">
                <div className="px-3.5 text-[11px] font-extrabold uppercase tracking-wider text-gray-400">
                  Kampüs Kurumsal Sayfaları
                </div>
                {activeCorporateItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setSelectedCorporatePage(item);
                    }}
                    className="w-full text-left block px-3.5 py-2 rounded-xl text-sm font-bold text-[#DA2128] hover:bg-[#FFF5F5] cursor-pointer"
                  >
                    {item.title}
                  </button>
                ))}
              </div>
            )}
            <a
              href={sanitizeHref(campusSite.bilgiAlUrl, siteConfig.bilgiAlUrl)}
              target="_blank"
              rel="noreferrer"
              className="block text-center px-4 py-3 rounded-xl bg-[#DA2128] text-white text-sm font-bold mt-2"
            >
              Ön Kayıt / Bilgi Al
            </a>
          </div>
        )}
      </header>

      {/* 4. KAMPÜS TAM EKRAN SLAYT */}
      <HeroSlider
        key={campus.id}
        fallbackImage={sanitizeMediaUrl(campus.image, '')}
        items={effectiveSlides.map((sl) => ({
          id: sl.id,
          image: sanitizeMediaUrl(sl.image, campus.image),
          mobileImage: sl.mobileImage,
          video: sl.video,
          mobileVideo: sl.mobileVideo,
          onlyImage: sl.onlyImage,
          href: sl.ctaHref,
          alt: sl.title || campus.name,
        }))}
        renderContent={(i) => {
          const activeHeroSlide = effectiveSlides[i];
          return (
            <div className="max-w-3xl space-y-6 text-white">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-xs font-bold text-white">
            <MapPin className="w-3.5 h-3.5 text-[#FF6B70]" />
            <span>
              {activeHeroSlide.eyebrow || `${campus.city} / ${campus.district} · ${campusSite.slogan}`}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight text-white [text-wrap:balance]">
            {activeHeroSlide.title}
            {activeHeroSlide.highlight && (
              <>
                {' '}
                <span className="text-[#FF6B70]">{activeHeroSlide.highlight}</span>
              </>
            )}
          </h1>

          <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl">
            {activeHeroSlide.subtitle}
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            {campus.grades.map((grade) => (
              <span
                key={grade}
                className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-xs font-bold text-white"
              >
                {grade}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {activeHeroSlide.ctaLabel && (() => {
              const rawHref = activeHeroSlide.ctaHref || siteConfig.bilgiAlUrl;
              const safeHref = sanitizeHref(rawHref, siteConfig.bilgiAlUrl);
              const isPdfLink =
                Boolean(getMediaIdFromUrl(safeHref)) || safeHref.toLowerCase().endsWith('.pdf');
              const isAnchorLink = safeHref.startsWith('#');
              if (isPdfLink) {
                return (
                  <button
                    type="button"
                    onClick={() =>
                      setPreviewPdf({
                        url: safeHref,
                        title: activeHeroSlide.ctaLabel || activeHeroSlide.title,
                      })
                    }
                    className="px-6 py-3.5 rounded-2xl bg-[#DA2128] hover:bg-[#B0171D] text-white font-bold text-sm shadow-lg flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>{activeHeroSlide.ctaLabel}</span>
                    <FileText className="w-4 h-4" />
                  </button>
                );
              }
              return (
                <a
                  href={safeHref}
                  target={isAnchorLink ? undefined : '_blank'}
                  rel={isAnchorLink ? undefined : 'noreferrer'}
                  className="px-6 py-3.5 rounded-2xl bg-[#DA2128] hover:bg-[#B0171D] text-white font-bold text-sm shadow-lg flex items-center gap-2 transition-colors"
                >
                  <span>{activeHeroSlide.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              );
            })()}
            <a
              href="#iletisim"
              className="px-6 py-3.5 rounded-2xl bg-white/15 hover:bg-white/25 text-white border border-white/25 font-bold text-sm backdrop-blur-md transition-colors"
            >
              Kampüs İletişim & Harita
            </a>
          </div>
        </div>
          );
        }}
      />

      {/* 5. HIZLI BİLGİ KARTLARI */}
      <section className="relative z-10 mt-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-5 flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#FFF5F5] text-[#DA2128] flex items-center justify-center shrink-0">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-gray-400">
                Eğitim Kademeleri
              </div>
              <div className="text-sm font-bold text-[#212529] mt-1">
                {campus.grades.join(', ')}
              </div>
            </div>
          </div>

          <a
            href={sanitizeHref(campusSite.mapUrl, '#iletisim')}
            target="_blank"
            rel="noreferrer"
            className="bg-white rounded-2xl border border-gray-200 hover:border-[#DA2128] shadow-lg p-5 flex items-start gap-3.5 transition-colors group"
          >
            <div className="w-10 h-10 rounded-xl bg-[#FFF5F5] text-[#DA2128] flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-gray-400 flex items-center gap-1">
                <span>Kampüs Adresi (Harita)</span>
                <ExternalLink className="w-3 h-3 text-[#DA2128]" />
              </div>
              <div className="text-xs font-bold text-[#212529] group-hover:text-[#DA2128] mt-1 leading-snug">
                {campus.address}
              </div>
            </div>
          </a>

          <a
            href={cleanPhoneHref}
            className="bg-white rounded-2xl border border-gray-200 hover:border-[#DA2128] shadow-lg p-5 flex items-start gap-3.5 transition-colors"
          >
            <div className="w-10 h-10 rounded-xl bg-[#FFF5F5] text-[#DA2128] flex items-center justify-center shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-gray-400">
                Kampüs Telefon
              </div>
              <div className="text-sm font-extrabold text-[#212529] mt-1 tabular-nums">
                {campus.phone}
              </div>
            </div>
          </a>

          <a
            href={`mailto:${campusEmail}`}
            className="bg-white rounded-2xl border border-gray-200 hover:border-[#DA2128] shadow-lg p-5 flex items-start gap-3.5 transition-colors"
          >
            <div className="w-10 h-10 rounded-xl bg-[#FFF5F5] text-[#DA2128] flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-gray-400">
                E-posta
              </div>
              <div className="text-sm font-bold text-[#212529] mt-1 truncate">{campusEmail}</div>
            </div>
          </a>
        </div>
      </section>

      {/* 6. KAMPÜS HAKKINDA & YÖNETİM MESAJI */}
      <section id="hakkimizda" className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#DA2128]">
              <Building2 className="w-4 h-4" />
              <span>{campus.name}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#212529] tracking-tight">
              {campusSite.aboutTitle}
            </h2>
            <p className="text-base text-[#495057] leading-relaxed whitespace-pre-line">
              {campusSite.aboutText}
            </p>

            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {campus.features.map((feat, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-[#F8F9FA] border border-gray-200 flex items-center gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#DA2128] shrink-0" />
                  <span className="text-sm font-bold text-[#212529]">{feat}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-[#F8F9FA] rounded-3xl border border-gray-200 p-7 sm:p-8 space-y-5 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#DA2128] text-white flex items-center justify-center shrink-0">
                  <HeartHandshake className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-extrabold uppercase tracking-wider text-[#DA2128]">
                    {campusSite.principalTitle || 'Kampüs Yönetimi'}
                  </div>
                  <h3 className="text-lg font-extrabold text-[#212529]">
                    {campusSite.principalName || `${campus.name} Yönetimi`}
                  </h3>
                </div>
              </div>
              <p className="text-sm text-[#495057] leading-relaxed italic whitespace-pre-line">
                “{campusSite.principalMessage}”
              </p>
              <div className="pt-2 border-t border-gray-200 flex items-center justify-between text-xs text-gray-500">
                <span>Bütüncül Eğitim Modeli</span>
                <span className="font-bold text-[#DA2128]">{campusSite.slogan}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. KADEMELER & İMKANLAR */}
      <section id="kademeler" className="py-16 bg-[#F8F9FA] border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#DA2128] mb-2">
              <Award className="w-4 h-4" />
              <span>Eğitim Kademelerimiz</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#212529]">
              {campus.name} Bünyesindeki Programlar
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {campus.grades.map((grade) => (
              <div
                key={grade}
                className="bg-white rounded-2xl border border-gray-200 p-6 space-y-3 shadow-xs hover:border-[#DA2128]/50 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-[#FFF5F5] text-[#DA2128] flex items-center justify-center">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-extrabold text-[#212529]">{grade}</h3>
                <p className="text-xs text-[#495057] leading-relaxed">
                  {campus.name} bünyesinde {grade} öğrencilerimize özel akademik koçluk, yabancı dil
                  edinimi ve değerler eğitimi uygulanmaktadır.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7B. GENEL MERKEZ YÖNETİM KURULU, KAMPÜS YÖNETİM EKİBİ VE KAMPÜS KURUMSAL SAYFALARI */}
      {(teachersItem || activeTeamMembers.length > 0 || activeCorporateItems.length > 0) && (
        <section id="kurumsal" className="py-16 lg:py-20 bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            {teachersItem && teachersItem.members && teachersItem.members.length > 0 && (
              <TeacherSlider members={teachersItem.members} title={teachersItem.title} />
            )}

            {activeTeamMembers.length > 0 && (
              <div id="yonetim-ekibi" className="space-y-6 scroll-mt-24">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#DA2128] mb-2">
                    <Users className="w-4 h-4" />
                    <span>Kampüs İdari Kadromuz</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#212529]">
                    {campus.name} Yönetim Ekibi
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {activeTeamMembers.map((member) => (
                    <article
                      key={member.id}
                      className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-xs hover:border-[#DA2128]/50 transition-colors flex flex-col"
                    >
                      <div className="relative w-full aspect-[4/5] overflow-hidden bg-[#F8F9FA] border-b border-gray-200">
                        <CmsImage
                          src={sanitizeMediaUrl(member.image, campus.image)}
                          fallbackSrc={campus.image}
                          alt={member.name}
                          className="absolute inset-0 w-full h-full object-cover object-top"
                        />
                        {member.department && (
                          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#212529]/85 text-white text-[10px] font-bold">
                            {member.department}
                          </span>
                        )}
                      </div>
                      <div className="p-4 sm:p-5 flex-1 flex flex-col space-y-1.5">
                        <div className="text-xs font-extrabold text-[#DA2128]">{member.role}</div>
                        <h3 className="text-base font-extrabold text-[#212529]">{member.name}</h3>
                        {member.bio && (
                          <p className="text-xs text-[#495057] leading-relaxed pt-1 whitespace-pre-line">
                            {member.bio}
                          </p>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {activeCorporateItems.length > 0 && (
              <div id="kurumsal-sayfalar" className="space-y-6 scroll-mt-24">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#DA2128] mb-2">
                    <Building2 className="w-4 h-4" />
                    <span>Kampüs Kurumsal</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#212529]">
                    {campus.name} Kurumsal Sayfaları
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {activeCorporateItems.map((item) => (
                    <article
                      key={item.id}
                      className="bg-[#F8F9FA] rounded-2xl border border-gray-200 overflow-hidden shadow-xs hover:border-[#DA2128]/60 transition-colors flex flex-col"
                    >
                      {item.image && (
                        <div className="h-44 overflow-hidden bg-gray-100 relative border-b border-gray-200">
                          <CmsImage
                            src={sanitizeMediaUrl(item.image, campus.image)}
                            fallbackSrc={campus.image}
                            alt={item.title}
                            className="w-full h-full object-cover"
                          />
                          {item.pdfUrl && (
                            <span className="absolute top-3 right-3 px-2 py-1 rounded-lg bg-[#212529]/90 text-white text-[10px] font-bold flex items-center gap-1">
                              <FileText className="w-3 h-3" />
                              PDF
                            </span>
                          )}
                        </div>
                      )}
                      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-1.5">
                          {item.subtitle && (
                            <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#DA2128]">
                              {item.subtitle}
                            </div>
                          )}
                          <h3 className="text-lg font-extrabold text-[#212529]">{item.title}</h3>
                          <p className="text-xs text-[#495057] leading-relaxed line-clamp-3">
                            {item.content?.[0] || ''}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setSelectedCorporatePage(item)}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#DA2128] hover:text-[#B0171D] cursor-pointer"
                        >
                          <span>Sayfayı İncele</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 7C. KAMPÜS PROJELERİ & ÇALIŞMALARI */}
      <section id="projeler" className="py-16 lg:py-20 bg-[#F8F9FA] border-b border-gray-200 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#DA2128] mb-2">
                <FolderKanban className="w-4 h-4" />
                <span>Kampüs Çalışmaları</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#212529]">
                {campus.name} Projeleri & Uygulamaları
              </h2>
            </div>
          </div>

          {activeProjects.length === 0 ? (
            <div className="p-8 rounded-3xl bg-white border border-gray-200 text-center text-sm text-gray-500">
              Bu kampüs için proje ve çalışma içerikleri yakında burada yayınlanacaktır.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeProjects.map((project) => (
                <article
                  key={project.id}
                  className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col"
                >
                  <div className="h-48 overflow-hidden bg-gray-100 relative">
                    <CmsImage
                      src={sanitizeMediaUrl(project.image, campus.image)}
                      fallbackSrc={campus.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#DA2128] text-white text-[11px] font-bold">
                      {project.category}
                    </span>
                    {project.pdfUrl && (
                      <span className="absolute top-3 right-3 px-2 py-1 rounded-lg bg-[#212529]/90 text-white text-[10px] font-bold flex items-center gap-1">
                        <FileText className="w-3 h-3" />
                        PDF
                      </span>
                    )}
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      {project.subtitle && (
                        <div className="text-xs font-bold text-[#DA2128]">{project.subtitle}</div>
                      )}
                      <h3 className="text-base font-extrabold text-[#212529] leading-snug">
                        {project.title}
                      </h3>
                      <p className="text-xs text-[#495057] leading-relaxed line-clamp-3">
                        {project.summary || project.description}
                      </p>
                      {project.highlights && project.highlights.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {project.highlights.slice(0, 2).map((h, hIdx) => (
                            <span
                              key={hIdx}
                              className="px-2 py-0.5 rounded-md bg-[#F8F9FA] border border-gray-200 text-[11px] font-semibold text-[#495057]"
                            >
                              {h}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#DA2128] hover:text-[#B0171D] cursor-pointer"
                    >
                      <span>Proje Detayları</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 8. KAMPÜS HABER & DUYURULARI */}
      <section id="duyurular" className="py-16 lg:py-24 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#DA2128] mb-2">
                <Calendar className="w-4 h-4" />
                <span>Kampüs Gündemi</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#212529]">
                {campus.name} Haber, Duyuru ve Etkinlikleri
              </h2>
            </div>
          </div>

          {activeAnnouncements.length === 0 ? (
            <div className="p-8 rounded-3xl bg-[#F8F9FA] border border-gray-200 text-center text-sm text-gray-500">
              Bu kampüs için yakında yeni haber ve duyurular paylaşılacaktır.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeAnnouncements.map((item) => (
                <article
                  key={item.id}
                  className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col"
                >
                  <div className="h-48 overflow-hidden bg-gray-100 relative">
                    <CmsImage
                      src={sanitizeMediaUrl(item.image, campus.image)}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#DA2128] text-white text-[11px] font-bold">
                      {item.category}
                    </span>
                    {item.pdfUrl && (
                      <span className="absolute top-3 right-3 px-2 py-1 rounded-lg bg-[#212529]/90 text-white text-[10px] font-bold flex items-center gap-1">
                        <FileText className="w-3 h-3" />
                        PDF
                      </span>
                    )}
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="text-xs font-semibold text-gray-400">{item.date}</div>
                      <h3 className="text-base font-extrabold text-[#212529] leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#495057] leading-relaxed line-clamp-3">
                        {item.excerpt}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedAnnouncement(item)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#DA2128] hover:text-[#B0171D] cursor-pointer"
                    >
                      <span>Detayları Oku</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 9. KAMPÜS FOTOĞRAF GALERİSİ & HAREKETLİ FOTOĞRAF ŞERİDİ */}
      {(campusSite.galleryImages.length > 0 || liveGalleryImages.length >= 2) && (
        <section id="galeri" className="py-16 bg-[#F8F9FA] border-y border-gray-200 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#DA2128] mb-2">
                  Kampüsten Canlı Kareler
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#212529]">
                  Eğitim Ortamlarımız
                </h2>
              </div>
              <span className="text-xs font-semibold text-gray-500">
                Fotoğraflara tıklayarak büyütebilirsiniz
              </span>
            </div>
          </div>

          {liveGalleryImages.length >= 2 && (
            <div className="mt-6 overflow-hidden">
              <div className="flex w-max animate-okul-photo-strip">
                {[0, 1].map((dupIdx) => (
                  <div key={dupIdx} className="flex items-center gap-4 pr-4 shrink-0">
                    {liveGalleryImages.map((imgUrl, idx) => (
                      <button
                        key={`${dupIdx}-${imgUrl}-${idx}`}
                        type="button"
                        onClick={() => setLightboxImage(imgUrl)}
                        className="group relative w-64 sm:w-72 h-44 sm:h-48 rounded-2xl overflow-hidden border border-gray-200 bg-white shrink-0 shadow-sm hover:border-[#DA2128] transition-colors cursor-pointer"
                      >
                        <CmsImage
                          src={imgUrl}
                          alt={`${campus.name} Canlı Galeri ${idx + 1}`}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )}

          {campusSite.galleryImages.length > 0 && (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {campusSite.galleryImages.map((imgUrl, idx) => (
                  <button
                    key={`${imgUrl}-${idx}`}
                    type="button"
                    onClick={() => setLightboxImage(imgUrl)}
                    className="group relative h-44 sm:h-52 rounded-2xl overflow-hidden border border-gray-200 bg-white cursor-pointer"
                  >
                    <CmsImage
                      src={sanitizeMediaUrl(imgUrl, campus.image)}
                      alt={`${campus.name} Galeri ${idx + 1}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* 9B. KAMPÜS PDF DOKÜMANLARI & BROŞÜRLER */}
      {(campusSite.documents || []).length > 0 && (
        <section id="dokumanlar" className="py-14 bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#DA2128] mb-2">
                <FileText className="w-4 h-4" />
                <span>Bilgi & Rehber Belgeler</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#212529]">
                {campus.name} PDF Dokümanları & Broşürler
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {(campusSite.documents || []).map((docItem, idx) => (
                <button
                  key={`${docItem.url}-${idx}`}
                  type="button"
                  onClick={() => setPreviewPdf({ url: docItem.url, title: docItem.title })}
                  className="p-5 rounded-2xl bg-[#F8F9FA] hover:bg-[#FFF5F5] border border-gray-200 hover:border-[#DA2128] flex items-center justify-between gap-4 text-left transition-colors cursor-pointer group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-11 h-11 rounded-xl bg-[#DA2128] text-white flex items-center justify-center shrink-0">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-extrabold text-sm text-[#212529] group-hover:text-[#DA2128] truncate">
                        {docItem.title}
                      </div>
                      <div className="text-xs text-gray-500 mt-0.5">PDF Görüntüle / İndir</div>
                    </div>
                  </div>
                  <Download className="w-4 h-4 text-[#DA2128] shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 10. İLETİŞİM & KONUM */}
      <ContactSection
        whatsappUrl={cleanWhatsapp ? whatsappUrl : undefined}
        locations={[
          {
            id: campus.id,
            name: campus.name,
            address: campus.address,
            phone: campus.phone,
            email: campusEmail,
            mapQuery: campus.mapLocation || campus.address,
            mapUrl: campusSite.mapUrl,
            hours: campusSite.workingHours,
          },
        ]}
      />

      {/* 11. DİĞER KAMPÜS SİTELERİ & FOOTER */}
      <footer className="bg-[#212529] text-white/80 py-14 border-t border-white/10 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/10">
            <div>
              <div className="text-xl font-extrabold text-white tracking-tight">
                {siteConfig.brandTitle} — {campus.name}
              </div>
              <div className="mt-2 overflow-hidden max-w-xs">
                <span className="okul-gercek-okul-glide inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DA2128] text-white text-xs font-extrabold tracking-wide shadow">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{campusSite.slogan || siteConfig.brandSlogan}</span>
                </span>
              </div>
            </div>

            <a
              href="./"
              onClick={goHome}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-[#DA2128] text-white text-xs font-bold transition-colors self-start"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Genel Merkez Sitesine Dön</span>
            </a>
          </div>

          <div>
            <div className="text-xs font-extrabold uppercase tracking-wider text-white/50 mb-3">
              Diğer Okul Adı Kampüs Web Siteleri
            </div>
            <div className="flex flex-wrap gap-2">
              {allCampuses.map((c) => {
                const active = c.id === campus.id;
                return (
                  <a
                    key={c.id}
                    href={`?kampus=${c.id}`}
                    onClick={(e) => goToCampus(e, c.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-[#DA2128] text-white'
                        : 'bg-white/5 hover:bg-white/15 text-white/75 hover:text-white'
                    }`}
                  >
                    {c.name}
                  </a>
                );
              })}
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-white/50">
            <span>{siteConfig.copyrightText} <span className="text-white/40">Designed By iso.code</span></span>
            <span>{campus.address}</span>
          </div>
        </div>
      </footer>

      {/* DUYURU DETAY MODALI */}
      {selectedAnnouncement && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedAnnouncement(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56">
              <CmsImage
                src={sanitizeMediaUrl(selectedAnnouncement.image, campus.image)}
                alt={selectedAnnouncement.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedAnnouncement(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white text-[#212529] shadow cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#DA2128]">
                <span>{selectedAnnouncement.category}</span>
                <span>·</span>
                <span className="text-gray-500">{selectedAnnouncement.date}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#212529]">
                {selectedAnnouncement.title}
              </h3>
              <p className="text-sm text-[#495057] leading-relaxed whitespace-pre-line">
                {selectedAnnouncement.content}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                {selectedAnnouncement.pdfUrl ? (
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewPdf({
                        url: selectedAnnouncement.pdfUrl!,
                        title: selectedAnnouncement.pdfTitle || selectedAnnouncement.title,
                      });
                    }}
                    className="px-4 py-2.5 rounded-xl bg-[#DA2128] hover:bg-[#B0171D] text-white text-xs font-bold flex items-center gap-2 cursor-pointer"
                  >
                    <FileText className="w-4 h-4" />
                    <span>
                      {selectedAnnouncement.pdfTitle || 'Ekli PDF Dosyasını Görüntüle / İndir'}
                    </span>
                  </button>
                ) : (
                  <span />
                )}
                <button
                  type="button"
                  onClick={() => setSelectedAnnouncement(null)}
                  className="px-5 py-2.5 rounded-xl bg-[#212529] text-white text-xs font-bold cursor-pointer"
                >
                  Kapat
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* KAMPÜS KURUMSAL SAYFA DETAY MODALI */}
      {selectedCorporatePage && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedCorporatePage(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {selectedCorporatePage.image && (
              <div className="relative h-56">
                <CmsImage
                  src={sanitizeMediaUrl(selectedCorporatePage.image, campus.image)}
                  fallbackSrc={campus.image}
                  alt={selectedCorporatePage.title}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedCorporatePage(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-white text-[#212529] shadow cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            )}
            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-xs font-extrabold uppercase tracking-wider text-[#DA2128]">
                    {campus.name} · {selectedCorporatePage.subtitle || 'Kurumsal'}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#212529] mt-1">
                    {selectedCorporatePage.title}
                  </h3>
                </div>
                {!selectedCorporatePage.image && (
                  <button
                    type="button"
                    onClick={() => setSelectedCorporatePage(null)}
                    className="p-2 rounded-full bg-gray-100 text-[#212529] cursor-pointer shrink-0"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>

              <div className="space-y-3 text-sm text-[#495057] leading-relaxed whitespace-pre-line">
                {(selectedCorporatePage.content || []).map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-gray-100">
                {selectedCorporatePage.pdfUrl ? (
                  <button
                    type="button"
                    onClick={() =>
                      setPreviewPdf({
                        url: selectedCorporatePage.pdfUrl!,
                        title: selectedCorporatePage.pdfTitle || selectedCorporatePage.title,
                      })
                    }
                    className="px-4 py-2.5 rounded-xl bg-[#DA2128] hover:bg-[#B0171D] text-white text-xs font-bold flex items-center gap-2 cursor-pointer"
                  >
                    <FileText className="w-4 h-4" />
                    <span>
                      {selectedCorporatePage.pdfTitle || 'Ekli PDF Dosyasını Görüntüle / İndir'}
                    </span>
                  </button>
                ) : (
                  <span />
                )}
                <button
                  type="button"
                  onClick={() => setSelectedCorporatePage(null)}
                  className="px-5 py-2.5 rounded-xl bg-[#212529] text-white text-xs font-bold cursor-pointer"
                >
                  Kapat
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* KURUMSAL KİŞİ LİSTESİ MODALI (YÖNETİM KURULU / YÖNETİM EKİBİ) */}
      {memberModal && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setMemberModal(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white border-b border-gray-100 px-6 sm:px-8 py-5 flex items-start justify-between gap-4 z-10">
              <div>
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#DA2128]">
                  Kurumsal
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#212529]">{memberModal.title}</h2>
                {memberModal.subtitle && (
                  <p className="text-sm text-[#495057] mt-1">{memberModal.subtitle}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setMemberModal(null)}
                aria-label="Kapat"
                className="p-2 rounded-xl bg-[#F8F9FA] hover:bg-gray-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
              {(memberModal.members || []).map((member, idx) => (
                <figure key={`${member.name}-${idx}`} className="text-center">
                  <div className="aspect-square rounded-2xl overflow-hidden bg-[#F1F3F5] border border-gray-200">
                    <CmsImage
                      src={member.image || ''}
                      fallbackSrc="/src/assets/images/kisi.svg"
                      alt={member.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <figcaption className="mt-3 space-y-0.5">
                    <div className="text-sm font-extrabold text-[#212529]">{member.name}</div>
                    <div className="text-xs font-semibold text-[#DA2128]">{member.role}</div>
                  </figcaption>
                </figure>
              ))}
              {(!memberModal.members || memberModal.members.length === 0) &&
                (memberModal.content || []).map((p, idx) => (
                  <p key={idx} className="col-span-full text-sm text-[#495057] leading-relaxed">
                    {p}
                  </p>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* KAMPÜS PROJE DETAY MODALI */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56">
              <CmsImage
                src={sanitizeMediaUrl(selectedProject.image, campus.image)}
                fallbackSrc={campus.image}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white text-[#212529] shadow cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#DA2128]">
                <span>{selectedProject.category}</span>
                {selectedProject.subtitle && (
                  <>
                    <span>·</span>
                    <span className="text-gray-500">{selectedProject.subtitle}</span>
                  </>
                )}
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#212529]">
                {selectedProject.title}
              </h3>
              {selectedProject.summary && (
                <p className="text-sm font-semibold text-[#212529] leading-relaxed">
                  {selectedProject.summary}
                </p>
              )}
              {selectedProject.description && (
                <p className="text-sm text-[#495057] leading-relaxed whitespace-pre-line">
                  {selectedProject.description}
                </p>
              )}
              {selectedProject.highlights && selectedProject.highlights.length > 0 && (
                <div className="pt-2 space-y-2">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-gray-500">
                    Öne Çıkan Kazanımlar
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedProject.highlights.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-[#F8F9FA] border border-gray-200 flex items-center gap-2 text-xs font-bold text-[#212529]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#DA2128] shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-gray-100">
                {selectedProject.pdfUrl ? (
                  <button
                    type="button"
                    onClick={() =>
                      setPreviewPdf({
                        url: selectedProject.pdfUrl!,
                        title: selectedProject.pdfTitle || selectedProject.title,
                      })
                    }
                    className="px-4 py-2.5 rounded-xl bg-[#DA2128] hover:bg-[#B0171D] text-white text-xs font-bold flex items-center gap-2 cursor-pointer"
                  >
                    <FileText className="w-4 h-4" />
                    <span>
                      {selectedProject.pdfTitle || 'Proje PDF Dosyasını Görüntüle / İndir'}
                    </span>
                  </button>
                ) : (
                  <span />
                )}
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-5 py-2.5 rounded-xl bg-[#212529] text-white text-xs font-bold cursor-pointer"
                >
                  Kapat
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* GALERİ LIGHTBOX */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxImage(null)}
            className="absolute top-5 right-5 p-2.5 rounded-full bg-white text-[#212529] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <CmsImage
            src={sanitizeMediaUrl(lightboxImage, campus.image)}
            alt={campus.name}
            className="max-w-4xl w-full max-h-[85vh] object-contain rounded-2xl"
          />
        </div>
      )}

      {previewPdf && (
        <PdfPreviewModal
          url={previewPdf.url}
          title={previewPdf.title}
          onClose={() => setPreviewPdf(null)}
        />
      )}
    </div>
  );
};
