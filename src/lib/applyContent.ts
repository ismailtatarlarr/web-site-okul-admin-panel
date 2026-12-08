import {
  APPROACH_PILLARS,
  HR_BRANCHES,
  HR_POSITIONS,
} from '../data/schoolData';
import { SCHOLARSHIP_ITEMS, PROJECT_ITEMS } from '../data/burslarAndProjeler';
import { NATIONAL_COMPETITION_ITEMS } from '../data/ulusalYarismalar';
import { COMMUNITY_PROGRAMS, COMMUNITY_PROGRAM_INTRO } from '../data/toplumaFayda';
import {
  DEFAULT_CAMPUSES,
  DEFAULT_CORPORATE_ITEMS,
  DEFAULT_EDUCATION_MENU_ITEMS,
  DEFAULT_EDUCATION_STAGES,
  DEFAULT_HERO_SLIDES,
  DEFAULT_NEWS_ITEMS,
  DEFAULT_POPUPS,
  DEFAULT_SITE_CONFIG,
  campusPagesStore,
} from './cmsService';
import type { ContentOverrides } from './contentStore';

function replaceIn<T>(target: T[], next: T[] | undefined): void {
  if (Array.isArray(next)) target.splice(0, target.length, ...next);
}

// Sitenin her yerinde kullanilan dizileri yerinde gunceller; render'dan once cagrilir.
export function applyContent(o: ContentOverrides): void {
  if (o.siteConfig) Object.assign(DEFAULT_SITE_CONFIG, o.siteConfig);
  replaceIn(DEFAULT_HERO_SLIDES, o.heroSlides);
  replaceIn(DEFAULT_POPUPS, o.popups);
  replaceIn(DEFAULT_CAMPUSES, o.campuses);
  replaceIn(DEFAULT_NEWS_ITEMS, o.newsItems);
  replaceIn(DEFAULT_EDUCATION_STAGES, o.educationStages);
  replaceIn(APPROACH_PILLARS, o.approachPillars);
  replaceIn(DEFAULT_CORPORATE_ITEMS, o.corporateItems);
  replaceIn(DEFAULT_EDUCATION_MENU_ITEMS, o.educationMenuItems);
  replaceIn(SCHOLARSHIP_ITEMS, o.scholarships);
  replaceIn(PROJECT_ITEMS, o.projects);
  replaceIn(NATIONAL_COMPETITION_ITEMS, o.competitions);
  replaceIn(COMMUNITY_PROGRAMS, o.communityPrograms);
  replaceIn(HR_POSITIONS, o.hrPositions);
  replaceIn(HR_BRANCHES, o.hrBranches);
  if (o.communityIntro) Object.assign(COMMUNITY_PROGRAM_INTRO, o.communityIntro);
  if (o.campusPages) {
    for (const key of Object.keys(campusPagesStore)) delete campusPagesStore[key];
    Object.assign(campusPagesStore, o.campusPages);
  }
}
