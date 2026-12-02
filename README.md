# Joshua Lapitan – Portfolio

A neo-brutalist developer portfolio built with **React 18 + TypeScript + Tailwind CSS 3** (Vite).
Features a colourful dark theme (default) with a light option, and an English / Khmer language switcher.

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build
```

## Folder structure

```
src/
├── assets/            profile photo + generated project thumbnails
├── components/
│   ├── cards/         SkillCard, ProjectCard, TimelineColumn, IdCard, ContactLink
│   ├── icons/         TechIcon (31 logos), SocialIcon, Flag
│   ├── layout/        Navbar, Footer
│   ├── sections/      Hero, About, Skills, Projects, Experience, Contact
│   └── ui/            Button, Tag, IconLink, Logo, SocialLinks
├── context/           SettingsContext (theme + language, saved in localStorage)
├── data/              profile.ts, skills.ts, projects.ts, experience.ts
├── hooks/             useTranslation
├── i18n/              ui.ts (English + Khmer UI text)
├── lib/               cn, brand colour classes, storage helpers
├── types/             shared TypeScript types
├── App.tsx
├── index.css          theme tokens (CSS variables) + grid-paper utilities
└── main.tsx
```

## Make it yours

| What                          | Where                                              |
| ----------------------------- | -------------------------------------------------- |
| Name, email, phone, links     | `src/data/profile.ts`                              |
| Skills and logos              | `src/data/skills.ts`                               |
| Projects (text, stack, links) | `src/data/projects.ts` (`githubUrl`, `demoUrl`)    |
| Experience and education      | `src/data/experience.ts`                           |
| Page text (EN + Khmer)        | `src/i18n/ui.ts`                                   |
| Profile photo                 | replace `src/assets/profile.jpg`                   |
| Project thumbnails            | `src/assets/projectArt.ts` (or swap in real images)|
| Colours and fonts             | `tailwind.config.ts` and `src/index.css`           |

Every piece of translated text is stored as `{ en, km }`, so adding a field means filling in both languages.

## How theming works

`src/index.css` defines CSS variables (`--bg`, `--paper`, `--ink`, `--line`, …) for the light theme and
for `[data-theme='dark']`. Tailwind colours such as `bg-paper`, `text-ink` and `border-line` point at
those variables, so components never need `dark:` variants. The only brand colours are lime and violet (same in both themes);
skill logos are greyscale.

## Notes

- Placeholder content (projects, education, company names, links, phone) is sample data. Replace it with yours.
- Project links set to `#` stay inert; real `https://` links open in a new tab.
- Khmer translations were machine-written. Please have a native speaker review them before launch.
