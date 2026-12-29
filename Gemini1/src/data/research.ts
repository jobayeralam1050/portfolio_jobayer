/**
 * =========================================================================
 * RESEARCH INTERESTS & RESEARCH EXPERIENCE
 * =========================================================================
 * Update research interests, add papers, fill in pending abstract/PDF
 * details, or add field research projects here.
 */

import type { ResearchItem } from './types';

export const RESEARCH_INTERESTS: string[] = [
  'Applied Economics',
  'Development Economics',
  'Econometrics',
  'Household Welfare',
  'Public Policy',
  'Labour Economics',
  'Research and Data Analysis',
];

export const RESEARCH_EXPERIENCE: ResearchItem[] = [
  {
    id: 'lurs-2026',
    role: 'Research Paper Presenter & Co-author',
    venueOrOrg: 'LURS Student Research Conference 2026',
    subVenue: 'Leading University',
    projectType: 'Conference Paper',
    title:
      'Income Heterogeneity in the Cooking Fuel–Health Expenditure Nexus: Evidence from Rural Bangladesh',
    dates: '2026',
    slots: [
      { label: 'Abstract', content: '' },
      { label: 'Research Methodology', content: '' },
      {
        label: 'Conference Information',
        content: 'LURS Student Research Conference 2026, Leading University.',
      },
      { label: 'Paper PDF', content: '' },
      { label: 'Related Publication Links', content: '' },
    ],
  },
  {
    id: 'napd-msei',
    role: 'Data Enumerator',
    venueOrOrg: 'National Academy for Planning and Development (NAPD)',
    projectType: 'Field Research Project',
    title: 'Adapting the Minimum Survival Expenditure Index (MSEI) for Bangladesh',
    dates: '[Dates]',
    isDatePlaceholder: true,
    externalUrl: 'https://msei-bd.vercel.app/',
    externalLabel: 'Project Website',
  },
];
