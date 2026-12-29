/**
 * =========================================================================
 * LEADERSHIP & ORGANIZATIONAL EXPERIENCE
 * =========================================================================
 * Add, edit, reorder, or remove student leadership roles here.
 * Use `startsOn: 'YYYY-MM-DD'` on future roles so "Upcoming" automatically
 * updates to "Current" once the start date arrives.
 */

import type { ExperienceItem } from './types';

export const LEADERSHIP_EXPERIENCE: ExperienceItem[] = [
  {
    id: 'epn-sust',
    title: 'General Secretary',
    organization: 'Economics and Policy Network, SUST',
    period: 'Jan 2027–Present',
    status: 'upcoming',
    startsOn: '2027-01-01',
    description: '',
  },
  {
    id: 'ssn-sust',
    title: 'General Secretary',
    organization: 'Socchar Students’ Network, SUST Chapter',
    period: 'February 2026–Present',
    status: 'current',
    description: '',
  },
  {
    id: 'sust-fitness',
    title: 'Vice President',
    organization: 'SUST Fitness Club',
    period: 'March 2026–Present',
    status: 'current',
    description: '',
  },
  {
    id: 'bandhujon',
    title: 'Finance Secretary',
    organization: 'Bandhujon, SUST',
    period: 'February 2026–Present',
    status: 'current',
    description: '',
  },
  {
    id: 'kaizen-sust',
    title: 'Executive Member',
    organization: 'Kaizen, SUST',
    period: 'December 2024–June 2025',
    status: 'completed',
    description: '',
  },
  {
    id: 'initiative-students',
    title: 'Member',
    organization: 'Initiative for Students',
    period: '[Dates]',
    status: 'unspecified',
    isDatePlaceholder: true,
    description: '',
  },
  {
    id: 'mymensingh-assoc',
    title: 'Assistant Information and Communication Secretary',
    organization: 'Mymensingh Students’ Association, SUST',
    period: 'December 2024–June 2025',
    status: 'completed',
    description: '',
  },
];
