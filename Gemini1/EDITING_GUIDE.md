# Portfolio Editing & Deployment Guide — Jobayer Alam

This portfolio is fully **data-driven** and **static hosting ready** (works on GitHub Pages, Cloudflare Pages, Vercel, and Netlify with zero backend required).

Every section reads its content from simple, clearly named files inside `src/data/`. You do **not** need to edit React components to add, update, reorder, or remove your information.

---

## Quick File Map

| What you want to update | File or folder to edit |
| :--- | :--- |
| Name, bio, phone, email, university, portrait, CV PDF toggle | `src/data/profile.ts` |
| LinkedIn, ORCID iD, Facebook, YouTube links | `src/data/socialLinks.ts` |
| Degrees, institutions, CGPA/GPA, graduation dates | `src/data/education.ts` |
| Research interests, conference papers, field projects | `src/data/research.ts` |
| Jobs, editorial roles, remote internships | `src/data/experience.ts` |
| Student leadership & club positions | `src/data/leadership.ts` |
| Awards, olympiads, debate & sports achievements | `src/data/achievements.ts` |
| Conferences, workshops, volunteering, skills & languages | `src/data/activities.ts` |
| Writing intro, editorial roles, published articles/essays | `src/data/writing.ts` |
| Gallery photos, titles, captions, descriptions, categories | `src/data/gallery.ts` |
| Actual photo files (`.jpg`, `.jpeg`, `.png`, `.webp`) | `public/images/gallery/` |
| Downloadable CV PDF file | `public/files/Jobayer_Alam_CV.pdf` |

---

## 1. How to Edit Personal Information

Open `src/data/profile.ts`:
- Edit `PROFILE` to change your name, identity line, location, phone, email, university, or hero introduction.
- Edit `ABOUT.paragraphs` to update your About biography.
- **To attach your finalized CV PDF:**
  1. Save the file as `public/files/Jobayer_Alam_CV.pdf`.
  2. In `src/data/profile.ts`, change `CV_CONFIG.isUploaded` from `false` to `true`.

---

## 2. How to Update Education and Experience

### Education (`src/data/education.ts`)
Add, edit, or delete entries inside `EDUCATION`. Example of adding a new degree:

```ts
{
  id: 'msc-econ',
  degree: 'MSc in Economics',
  institution: 'University Name',
  location: 'City, Country',
  gradeLabel: 'CGPA',
  gradeValue: 'X.XX / 4.00',
  period: '2027 – 2029',
  inProgress: false,
}
```

### Research (`src/data/research.ts`)
- Edit `RESEARCH_INTERESTS` to add or remove research topics.
- Edit `RESEARCH_EXPERIENCE` to add a new paper/project or fill in the empty `content` strings inside `slots` (`Abstract`, `Research Methodology`, `Paper PDF`, `Related Publication Links`).

### Professional Experience (`src/data/experience.ts`)
Add, edit, or remove items in `PROFESSIONAL_EXPERIENCE`. Add your role summary inside `description: '...'`.

### Leadership (`src/data/leadership.ts`)
Add, edit, or remove items in `LEADERSHIP_EXPERIENCE`.
- For future roles, include `status: 'upcoming'` and `startsOn: 'YYYY-MM-DD'`. Once that date passes, the website automatically switches the label from **Upcoming** to **Current**.

---

## 3. How to Add or Remove Achievements & Activities

- **Achievements:** Open `src/data/achievements.ts` and add or delete an object inside `ACHIEVEMENTS`. Categories supported: `'Economics & Academic'`, `'Debate'`, or `'Sports & Athletics'`.
- **Conferences & Workshops:** Edit `CONFERENCES_AND_WORKSHOPS` in `src/data/activities.ts`.
- **Volunteering & Events:** Edit `VOLUNTEERING` in `src/data/activities.ts`.
- **Skills & Languages:** Edit `SKILLS` and `LANGUAGES` in `src/data/activities.ts`.

---

## 4. How to Add, Edit, Remove, or Reorder Gallery Images

1. Copy your photograph (`.jpg`, `.jpeg`, `.png`, or `.webp`) into:
   `public/images/gallery/`
   For example: `public/images/gallery/leadership-02.jpg`.
2. Open `src/data/gallery.ts` and add or update an entry in `GALLERY_ITEMS`:

```ts
{
  id: 'leadership-02',
  src: '/images/gallery/leadership-02.jpg',
  isUploaded: true,
  title: 'Annual General Meeting 2026',
  caption: 'Short caption shown under the photo.',
  description: 'Full description shown when visitors click the photo to open the lightbox.',
  date: '2026',
  category: 'Leadership',
}
```

- **Categories available:** `Leadership`, `Academic & Research`, `Conferences`, `Workshops`, `Volunteering`, `Events`, `Sports`, `Achievements`, `Other Activities`.
- **Edit:** Change any field (`title`, `caption`, `description`, `date`, `category`).
- **Delete:** Remove the object from `GALLERY_ITEMS` (and optionally delete the image file from `public/images/gallery/`).
- **Reorder:** Cut and paste objects up or down inside `GALLERY_ITEMS`.

---

## 5. How to Change Social Media Links and ORCID iD

Open `src/data/socialLinks.ts`:

```ts
export const SOCIAL_LINKS = {
  linkedin: {
    url: 'https://linkedin.com/in/jobayeralam',
    label: 'linkedin.com/in/jobayeralam',
  },
  orcid: {
    id: '0000-0002-1825-0097',
    url: 'https://orcid.org/0000-0002-1825-0097',
    placeholderLabel: 'ORCID iD — pending',
  },
  facebook: {
    url: 'https://facebook.com/yourprofile',
    label: 'Facebook',
  },
  youtube: {
    url: 'https://youtube.com/@yourchannel',
    label: 'YouTube',
  },
};
```

- As soon as you add a real `orcid.url`, the clickable ORCID link appears in the **Hero**, **Contact**, and **Footer**.
- Leaving `facebook.url` or `youtube.url` empty (`''`) keeps that icon cleanly hidden until your real link is ready.

---

## 6. How to Add Writing and Editorial Publications

Open `src/data/writing.ts` and add entries to `articles`:

```ts
articles: [
  {
    id: 'article-01',
    title: 'Title of Your Published Article',
    publication: 'The Daily Education BD',
    date: 'June 2026',
    url: 'https://example.com/your-article',
    summary: 'Optional one-sentence overview of the piece.',
  },
],
```

---

## 7. How to Publish Updates Through GitHub and Hosting Platforms

Whenever you edit files in `src/data/` or add images in `public/`:

1. Commit and push your changes to GitHub:
   ```bash
   git add .
   git commit -m "Update portfolio content"
   git push origin main
   ```
2. Your hosting platform automatically rebuilds and publishes the site:
   - **Vercel:** Framework Preset `Vite` · Build Command `npm run build` · Output Directory `dist`
   - **Cloudflare Pages:** Build Command `npm run build` · Build Output Directory `dist`
   - **Netlify:** Build Command `npm run build` · Publish Directory `dist`
   - **GitHub Pages:** Deploy the built `dist/` folder via GitHub Actions (set `base` in `vite.config.ts` to `'/<repo-name>/'` if deploying to a project subpath instead of a custom domain).

---

## 8. Summary of Core Editable Locations

- **Text & CV data:** `src/data/*.ts`
- **Gallery images:** `public/images/gallery/`
- **Downloadable CV PDF:** `public/files/Jobayer_Alam_CV.pdf`
- **Portrait image:** `public/assets/aistudio/pic_jobayer_alam_d42f5c79.jpeg` (or replace `portraitSrc` in `src/data/profile.ts`)
