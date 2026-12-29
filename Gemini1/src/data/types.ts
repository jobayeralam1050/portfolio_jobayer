/**
 * Shared TypeScript types for all editable portfolio data modules.
 * You normally do NOT need to edit this file.
 */

export type RoleTimingStatus = 'current' | 'upcoming' | 'completed' | 'unspecified';

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  academicStatus?: string;
  gradeLabel: string;
  gradeValue: string;
  period: string;
  inProgress?: boolean;
  isDatePlaceholder?: boolean;
  notes?: string;
}

export interface ResearchSlot {
  label: string;
  content: string; // Leave empty "" until ready to add
  href?: string;
  linkLabel?: string;
}

export interface ResearchItem {
  id: string;
  role: string;
  venueOrOrg: string;
  subVenue?: string;
  projectType: 'Conference Paper' | 'Field Research Project';
  title: string;
  dates: string;
  isDatePlaceholder?: boolean;
  externalUrl?: string;
  externalLabel?: string;
  slots?: ResearchSlot[];
}

export interface ExperienceItem {
  id: string;
  title: string;
  organization: string;
  organizationNote?: string;
  period: string;
  status: RoleTimingStatus;
  startsOn?: string; // ISO date (YYYY-MM-DD) for automatic upcoming → current handling
  isDatePlaceholder?: boolean;
  description: string; // Editable — leave empty until ready to add responsibilities
}

export interface ActivityItem {
  id: string;
  role: string;
  title: string;
  organizerOrContext?: string;
  yearLabel?: string;
  status: RoleTimingStatus;
  startsOn?: string;
}

export interface AchievementItem {
  id: string;
  distinction: string;
  title: string;
  organizationOrEvent?: string;
  year?: string;
  category: 'Economics & Academic' | 'Debate' | 'Sports & Athletics';
}

export interface VolunteeringItem {
  id: string;
  role: string;
  event: string;
  periodDisplay: string;
  timelineNotes?: { label: string; status: RoleTimingStatus }[];
  status: RoleTimingStatus;
}

export interface WritingArticleItem {
  id: string;
  title: string;
  publication: string;
  date: string;
  url?: string;
  summary?: string;
}

export interface SkillGroup {
  category: string;
  items: {
    name: string;
    level: 'Advanced' | 'Intermediate' | 'Beginner';
  }[];
}

export interface LanguageItem {
  language: string;
  proficiency: string;
}

export interface NavChild {
  id: string;
  label: string;
}

export interface NavItem {
  id: string;
  label: string;
  children?: NavChild[];
}

/**
 * Determines whether an entry with an ISO `startsOn` date is still upcoming
 * relative to today. Keeps "Upcoming" labels accurate automatically.
 */
export function resolveRoleStatus(item: {
  status: RoleTimingStatus;
  startsOn?: string;
}): RoleTimingStatus {
  if (!item.startsOn) return item.status;
  const start = new Date(`${item.startsOn}T00:00:00`);
  const now = new Date();
  if (Number.isNaN(start.getTime())) return item.status;
  return start > now ? 'upcoming' : 'current';
}
