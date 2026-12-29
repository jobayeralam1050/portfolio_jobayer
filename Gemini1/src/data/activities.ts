/**
 * =========================================================================
 * CONFERENCES, WORKSHOPS, VOLUNTEERING, SKILLS & LANGUAGES
 * =========================================================================
 * Manage conferences/seminars, volunteering/event organizing, skills,
 * and languages from this single file.
 */

import type {
  ActivityItem,
  LanguageItem,
  SkillGroup,
  VolunteeringItem,
} from './types';

export const CONFERENCES_AND_WORKSHOPS: ActivityItem[] = [
  {
    id: 'digital-skill-workshop',
    role: 'Trainer',
    title: 'Day-Long Digital Skill Workshop',
    organizerOrContext: 'Organized by Socchar Students’ Network (SSN), SUST',
    status: 'completed',
  },
  {
    id: 'icjr-2026',
    role: 'Participant',
    title: '2nd International Conference on the July Revolution (ICJR-II 2026)',
    yearLabel: '2026',
    status: 'completed',
  },
  {
    id: 'hr-workshop-quiz',
    role: 'Anchor',
    title:
      'Workshop and Quiz Competition on “Human Rights and Student Activism: Opportunities and Responsibility”',
    yearLabel: '2026',
    status: 'completed',
  },
  {
    id: 'youth-hr-defenders',
    role: 'Speaker',
    title:
      '“Empowering the Next Generation: Youth as Human Rights Defenders in Bangladesh”',
    status: 'completed',
  },
  {
    id: 'sust-half-marathon-launch-2027',
    role: 'Anchor',
    title: 'SUST Half Marathon 2027 Launching and Community Meetup',
    yearLabel: '2027',
    status: 'upcoming',
    startsOn: '2027-01-01',
  },
  {
    id: 'higher-ed-roadmap',
    role: 'Speaker',
    title: 'Seminar on “Higher Education Roadmap: Dream, Deserve, Direction”',
    status: 'completed',
  },
];

export const VOLUNTEERING: VolunteeringItem[] = [
  {
    id: 'language-legacy-run',
    role: 'Organizer',
    event: 'Language Legacy Run 2024',
    periodDisplay: '2024',
    status: 'completed',
  },
  {
    id: 'sust-half-marathon',
    role: 'Organizer',
    event: 'SUST Half Marathon 2025 and 2027',
    periodDisplay: '2025 · 2027',
    timelineNotes: [
      { label: '2025 Edition — Completed', status: 'completed' },
      { label: '2027 Edition — Upcoming', status: 'upcoming' },
    ],
    status: 'upcoming',
  },
  {
    id: 'earth-olympiad-2025',
    role: 'Volunteer',
    event: 'National Earth Olympiad 2025',
    periodDisplay: '2025',
    status: 'completed',
  },
  {
    id: 'economics-olympiad-vol-2025',
    role: 'Volunteer',
    event: 'Economics Olympiad 2025',
    periodDisplay: '2025',
    status: 'completed',
  },
  {
    id: 'imun-2023',
    role: 'Intern Campus Ambassador',
    event: 'IMUN Batch II 2023',
    periodDisplay: '2023',
    status: 'completed',
  },
  {
    id: 'environment-olympiad-2024',
    role: 'Campus Ambassador',
    event: 'Bangladesh Environment Olympiad 2024',
    periodDisplay: '2024',
    status: 'completed',
  },
];

export const SKILLS: SkillGroup[] = [
  {
    category: 'Data Analysis',
    items: [
      { name: 'Stata', level: 'Intermediate' },
      { name: 'R', level: 'Intermediate' },
      { name: 'Python', level: 'Beginner' },
    ],
  },
  {
    category: 'Productivity & Research',
    items: [
      { name: 'Microsoft Word', level: 'Advanced' },
      { name: 'Microsoft Excel', level: 'Advanced' },
      { name: 'Microsoft PowerPoint', level: 'Advanced' },
      { name: 'Zotero', level: 'Intermediate' },
      { name: 'LaTeX', level: 'Intermediate' },
    ],
  },
  {
    category: 'Design & Media',
    items: [
      { name: 'Canva', level: 'Advanced' },
      { name: 'CapCut', level: 'Intermediate' },
      { name: 'InShot', level: 'Intermediate' },
    ],
  },
  {
    category: 'Communication',
    items: [{ name: 'Content Writing', level: 'Intermediate' }],
  },
];

export const LANGUAGES: LanguageItem[] = [
  { language: 'Bangla', proficiency: 'Reading, Writing and Speaking' },
  { language: 'English', proficiency: 'Reading, Writing and Speaking' },
  { language: 'Hindi', proficiency: 'Speaking' },
  { language: 'Arabic', proficiency: 'Reading' },
];
