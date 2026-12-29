/**
 * =========================================================================
 * PERSONAL PROFILE, ABOUT, CV & NAVIGATION
 * =========================================================================
 * Edit this file to update your name, introduction, About paragraphs,
 * university/location, phone, email, portrait path, or CV PDF setting.
 */

import type { NavItem } from './types';

export const PROFILE = {
  fullName: 'Jobayer Alam',
  monogram: 'JA',
  identityLine: 'Economics Undergraduate | Research Enthusiast | Student Leader',
  location: 'Sylhet, Bangladesh',
  phoneDisplay: '+880 1642-238026',
  phoneHref: 'tel:+8801642238026',
  email: '2021231022@student.sust.edu',
  university: 'Shahjalal University of Science and Technology (SUST)',
  universityShort: 'SUST, Sylhet, Bangladesh',
  portraitSrc: '/assets/aistudio/pic_jobayer_alam_d42f5c79.jpeg',
  portraitAlt: 'Portrait of Jobayer Alam',
  heroIntro:
    'I am a fourth-year Economics undergraduate at Shahjalal University of Science and Technology (SUST) with experience in student research, field data collection, editorial work, and organizational leadership. I am seeking international scholarship, graduate study, research, and internship opportunities in economics, development, and public policy.',
};

/**
 * CV PDF Settings:
 * 1. Save your PDF to: public/files/Jobayer_Alam_CV.pdf
 * 2. Change `isUploaded` from `false` to `true`.
 */
export const CV_CONFIG = {
  url: '/files/Jobayer_Alam_CV.pdf',
  fileName: 'Jobayer_Alam_CV.pdf',
  isUploaded: false,
};

export const ABOUT = {
  paragraphs: [
    'I am currently pursuing a Bachelor of Science (BSc) in Economics at Shahjalal University of Science and Technology (SUST), Sylhet, Bangladesh (4th Year, 2nd Semester; CGPA 3.66/4.00). My academic work centers on applied economics, development issues, quantitative analysis, and evidence-based public policy.',
    'In research, I have contributed as a co-author and presenter to a student conference paper examining cooking fuel and household health expenditure in rural Bangladesh, and worked as a field data enumerator for the National Academy for Planning and Development (NAPD) on adapting the Minimum Survival Expenditure Index (MSEI) for Bangladesh.',
    'Beyond coursework and empirical work, I have served in editorial and communications roles—including Chief Editor of The Daily Education BD and Campus Representative for The Daily Bhorer Bani—alongside executive leadership across student networks, academic societies, and athletic organizations at SUST. I am actively interested in international scholarships, research collaborations, and internships in economics, development, and policy.',
  ],
};

/**
 * Navigation matches the exact vertical section order of the page.
 * Gallery is placed right before Writing & Editorial.
 */
export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'research', label: 'Research' },
  {
    id: 'experience',
    label: 'Experience',
    children: [
      { id: 'experience', label: 'Professional Experience' },
      { id: 'leadership', label: 'Leadership & Organizations' },
    ],
  },
  {
    id: 'activities',
    label: 'Activities',
    children: [
      { id: 'activities', label: 'Conferences & Workshops' },
      { id: 'achievements', label: 'Awards & Achievements' },
      { id: 'volunteering', label: 'Volunteering & Events' },
    ],
  },
  { id: 'skills', label: 'Skills' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'writing', label: 'Writing' },
  { id: 'contact', label: 'Contact' },
];

export const ALL_SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'research', label: 'Research' },
  { id: 'experience', label: 'Experience' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'activities', label: 'Conferences & Workshops' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'volunteering', label: 'Volunteering' },
  { id: 'skills', label: 'Skills & Languages' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'writing', label: 'Writing' },
  { id: 'contact', label: 'Contact' },
];
