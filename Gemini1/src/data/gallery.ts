/**
 * =========================================================================
 * JOBAYER ALAM — CENTRALIZED PHOTO GALLERY DATA
 * =========================================================================
 * Supported formats: JPG, JPEG, PNG, WebP.
 *
 * HOW TO ADD A REAL PHOTOGRAPH:
 * 1. Place the image file in: public/images/gallery/
 *    Example: public/images/gallery/leadership-01.jpg
 * 2. Update the matching object below:
 *    - `src: '/images/gallery/leadership-01.jpg'`
 *    - `isUploaded: true`
 *    - Update `title`, `caption`, `description`, `date`, and `category`.
 * 3. To add, remove, or reorder images, edit the `GALLERY_ITEMS` array.
 *    No changes to React components are required.
 */

export const GALLERY_CATEGORIES = [
  'All',
  'Leadership',
  'Academic & Research',
  'Conferences',
  'Workshops',
  'Volunteering',
  'Events',
  'Sports',
  'Achievements',
  'Other Activities',
] as const;

export type GalleryCategory = Exclude<(typeof GALLERY_CATEGORIES)[number], 'All'>;
export type GalleryFilter = (typeof GALLERY_CATEGORIES)[number];

export interface GalleryItem {
  id: string;
  src: string;
  isUploaded: boolean;
  title: string;
  caption: string;
  description: string;
  date: string;
  category: GalleryCategory;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'academic-research-01',
    src: '/images/gallery/academic-research-01.jpg',
    isUploaded: false,
    title: 'LURS Student Research Conference',
    caption: 'Paper presentation archive — Leading University.',
    description:
      'Reserved for photographs from presenting the co-authored paper “Income Heterogeneity in the Cooking Fuel–Health Expenditure Nexus: Evidence from Rural Bangladesh.”',
    date: '2026',
    category: 'Academic & Research',
  },
  {
    id: 'leadership-01',
    src: '/images/gallery/leadership-01.jpg',
    isUploaded: false,
    title: 'Student Leadership at SUST',
    caption: 'Campus organizations and student governance.',
    description:
      'Reserved for photographs documenting leadership roles with Socchar Students’ Network, SUST Fitness Club, Bandhujon, and Economics and Policy Network.',
    date: '2026',
    category: 'Leadership',
  },
  {
    id: 'conferences-01',
    src: '/images/gallery/conferences-01.jpg',
    isUploaded: false,
    title: 'ICJR-II 2026 Conference',
    caption: '2nd International Conference on the July Revolution.',
    description:
      'Reserved for photographs from participating in ICJR-II 2026.',
    date: '2026',
    category: 'Conferences',
  },
  {
    id: 'workshops-01',
    src: '/images/gallery/workshops-01.jpg',
    isUploaded: false,
    title: 'Day-Long Digital Skill Workshop',
    caption: 'Trainer session — Socchar Students’ Network (SSN), SUST.',
    description:
      'Reserved for photographs from training participants during the Day-Long Digital Skill Workshop.',
    date: 'Add Date',
    category: 'Workshops',
  },
  {
    id: 'volunteering-01',
    src: '/images/gallery/volunteering-01.jpg',
    isUploaded: false,
    title: 'National Olympiad Volunteering',
    caption: 'National Earth Olympiad & Economics Olympiad.',
    description:
      'Reserved for photographs from volunteering at the National Earth Olympiad 2025 and Economics Olympiad 2025.',
    date: '2025',
    category: 'Volunteering',
  },
  {
    id: 'events-01',
    src: '/images/gallery/events-01.jpg',
    isUploaded: false,
    title: 'SUST Half Marathon & Community Runs',
    caption: 'Organizing Language Legacy Run & SUST Half Marathon.',
    description:
      'Reserved for photographs from organizing Language Legacy Run 2024, SUST Half Marathon 2025, and upcoming 2027 community activities.',
    date: '2025',
    category: 'Events',
  },
  {
    id: 'sports-01',
    src: '/images/gallery/sports-01.jpg',
    isUploaded: false,
    title: 'Dhaka International Marathon 2026',
    caption: 'Marathon finisher and inter-semester tournaments.',
    description:
      'Reserved for photographs from finishing the Dhaka International Marathon 2026, football, and cricket tournaments.',
    date: '2026',
    category: 'Sports',
  },
  {
    id: 'achievements-01',
    src: '/images/gallery/achievements-01.jpg',
    isUploaded: false,
    title: 'Academic, Debate & Athletic Honors',
    caption: 'Certificates, stage moments, and team awards.',
    description:
      'Reserved for photographs from Bangladesh Economics Olympiad, NatEcon, Bangabandhu Debate Competition, and university sports.',
    date: 'Add Year',
    category: 'Achievements',
  },
  {
    id: 'other-01',
    src: '/images/gallery/other-01.jpg',
    isUploaded: false,
    title: 'Campus & Field Documentation',
    caption: 'Fieldwork, editorial activities, and campus life.',
    description:
      'Reserved for field data collection, editorial moments, and other academic or extracurricular memories.',
    date: 'Add Year',
    category: 'Other Activities',
  },
];
