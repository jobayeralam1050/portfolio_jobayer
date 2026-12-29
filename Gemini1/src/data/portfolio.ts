/**
 * Aggregated export file connecting all modular data files under src/data/.
 * To edit your information, open the specific file you need:
 * - src/data/profile.ts       (Name, Bio, Email, Phone, CV PDF, Navigation)
 * - src/data/socialLinks.ts   (LinkedIn, ORCID iD, Facebook, YouTube)
 * - src/data/education.ts     (Degrees, Institutions, CGPA/GPA)
 * - src/data/research.ts      (Research Interests, Papers, Projects)
 * - src/data/experience.ts    (Professional Experience)
 * - src/data/leadership.ts    (Leadership & Organizational Roles)
 * - src/data/achievements.ts  (Awards & Achievements)
 * - src/data/activities.ts    (Conferences, Workshops, Volunteering, Skills, Languages)
 * - src/data/gallery.ts       (Photo Gallery images & categories)
 * - src/data/writing.ts       (Writing & Editorial roles and articles)
 */

import { PROFILE, CV_CONFIG, ABOUT, NAV_ITEMS, ALL_SECTIONS } from './profile';
import { SOCIAL_LINKS } from './socialLinks';
import { EDUCATION } from './education';
import { RESEARCH_INTERESTS, RESEARCH_EXPERIENCE } from './research';
import { PROFESSIONAL_EXPERIENCE } from './experience';
import { LEADERSHIP_EXPERIENCE } from './leadership';
import { ACHIEVEMENTS } from './achievements';
import {
  CONFERENCES_AND_WORKSHOPS,
  VOLUNTEERING,
  SKILLS,
  LANGUAGES,
} from './activities';
import { WRITING } from './writing';

export { resolveRoleStatus } from './types';
export type {
  RoleTimingStatus,
  EducationItem,
  ResearchSlot,
  ResearchItem,
  ExperienceItem,
  ActivityItem,
  AchievementItem,
  VolunteeringItem,
  WritingArticleItem,
  SkillGroup,
  LanguageItem,
  NavChild,
  NavItem,
} from './types';

export const PORTFOLIO = {
  personal: {
    ...PROFILE,
    linkedinUrl: SOCIAL_LINKS.linkedin.url,
    linkedinLabel: SOCIAL_LINKS.linkedin.label,
  },
  socialLinks: SOCIAL_LINKS,
  cv: CV_CONFIG,
  about: ABOUT,
  researchInterests: RESEARCH_INTERESTS,
  education: EDUCATION,
  researchExperience: RESEARCH_EXPERIENCE,
  professionalExperience: PROFESSIONAL_EXPERIENCE,
  leadershipExperience: LEADERSHIP_EXPERIENCE,
  conferencesAndWorkshops: CONFERENCES_AND_WORKSHOPS,
  achievements: ACHIEVEMENTS,
  volunteering: VOLUNTEERING,
  writing: WRITING,
  skills: SKILLS,
  languages: LANGUAGES,
  navItems: NAV_ITEMS,
  allSections: ALL_SECTIONS,
};
