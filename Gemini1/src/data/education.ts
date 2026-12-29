/**
 * =========================================================================
 * EDUCATION
 * =========================================================================
 * Add, edit, reorder, or remove degrees/certificates in this array.
 * Entries appear in the order listed (recommended: most recent first).
 */

import type { EducationItem } from './types';

export const EDUCATION: EducationItem[] = [
  {
    id: 'bsc-econ',
    degree: 'BSc in Economics (In Progress)',
    institution: 'Shahjalal University of Science and Technology',
    location: 'Sylhet, Bangladesh',
    academicStatus: '4th Year, 2nd Semester',
    gradeLabel: 'CGPA',
    gradeValue: '3.66 / 4.00',
    period: 'Expected Graduation: [Month Year]',
    inProgress: true,
    isDatePlaceholder: true,
  },
  {
    id: 'hsc',
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Dhara University College',
    location: 'Mymensingh, Bangladesh',
    gradeLabel: 'GPA',
    gradeValue: '5.00 / 5.00',
    period: 'Year: [Year]',
    isDatePlaceholder: true,
  },
  {
    id: 'ssc',
    degree: 'Secondary School Certificate (SSC)',
    institution: 'Dhara High School',
    location: 'Mymensingh, Bangladesh',
    gradeLabel: 'GPA',
    gradeValue: '4.89 / 5.00',
    period: 'Year: [Year]',
    isDatePlaceholder: true,
  },
];
