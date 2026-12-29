/**
 * =========================================================================
 * WRITING & EDITORIAL
 * =========================================================================
 * Add real published articles, op-eds, or essays inside `articles`.
 * Example:
 * {
 *   id: 'sample-article-01',
 *   title: 'Your Article Title',
 *   publication: 'Publication Name',
 *   date: 'March 2026',
 *   url: 'https://example.com/article',
 *   summary: 'Optional one-sentence summary.',
 * }
 */

import type { WritingArticleItem } from './types';

export const WRITING = {
  intro:
    'Alongside academic research, I engage in campus journalism, editorial coordination, and remote content writing.',
  editorialRoles: [
    {
      role: 'Campus Representative',
      organization: 'The Daily Bhorer Bani',
      period: '2024–Present',
    },
    {
      role: 'Chief Editor',
      organization: 'The Daily Education BD',
      period: '2024–2026',
    },
    {
      role: 'Social Media Manager & Content Writer (Remote)',
      organization: 'Career Zone (Denmark-based consultancy)',
      period: '[Dates]',
    },
  ],
  articles: [] as WritingArticleItem[],
};
