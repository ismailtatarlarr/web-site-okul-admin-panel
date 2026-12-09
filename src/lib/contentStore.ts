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
  SiteConfig,
} from '../types/cms';
import type { ApproachPillar } from '../data/schoolData';
import type { ProjectItem, ScholarshipItem } from '../data/burslarAndProjeler';
import type { CommunityProgramItem } from '../data/toplumaFayda';

export interface CampusPageContent {
  site?: CampusSiteConfig;
  announcements?: CampusAnnouncement[];
  slides?: CampusSlide[];
  corporateItems?: CampusCorporateItem[];
  team?: CampusTeamMember[];
  projects?: CampusProject[];
}

export interface ContentOverrides {
  siteConfig?: Partial<SiteConfig>;
  heroSlides?: CmsHeroSlide[];
  popups?: SitePopupItem[];
  campuses?: CmsCampus[];
  newsItems?: CmsNewsItem[];
  educationStages?: CmsEducationStage[];
  approachPillars?: ApproachPillar[];
  corporateItems?: CmsCorporateItem[];
  educationMenuItems?: CmsEducationMenuItem[];
  scholarships?: ScholarshipItem[];
  projects?: ProjectItem[];
  competitions?: ProjectItem[];
  communityIntro?: { eyebrow: string; title: string; description: string };
  communityPrograms?: CommunityProgramItem[];
  hrPositions?: string[];
  hrBranches?: string[];
  campusPages?: Record<string, CampusPageContent>;
}

const DRAFT_KEY = 'okul_content_draft_v2';

// javascript:, vbscript: ve gorsel olmayan data: adreslerini etkisiz hale getirir.
function safeUrl(v: string): string {
  const t = v.replace(/[\x00-\x20]/g, '');
  if (/^(javascript|vbscript):/i.test(t)) return '#';
  if (/^data:/i.test(t) && !/^data:image\//i.test(t)) return '#';
  return v;
}

function sanitize<T>(value: T): T {
  if (typeof value === 'string') return safeUrl(value) as unknown as T;
  if (Array.isArray(value)) return value.map(sanitize) as unknown as T;
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) out[k] = sanitize(v);
    return out as T;
  }
  return value;
}

export function readDraft(): ContentOverrides | null {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    return raw ? sanitize(JSON.parse(raw) as ContentOverrides) : null;
  } catch {
    return null;
  }
}

export function saveDraft(content: ContentOverrides): void {
  localStorage.setItem(DRAFT_KEY, JSON.stringify(content));
}

export function clearDraft(): void {
  localStorage.removeItem(DRAFT_KEY);
}

// Oncelik: bu tarayicidaki taslak, sonra yayindaki content.json.
export async function loadOverrides(): Promise<ContentOverrides> {
  const draft = readDraft();
  if (draft) return draft;
  try {
    const res = await fetch('./content.json', { cache: 'no-cache' });
    if (!res.ok) return {};
    const data = (await res.json()) as ContentOverrides;
    return data && typeof data === 'object' ? sanitize(data) : {};
  } catch {
    return {};
  }
}
