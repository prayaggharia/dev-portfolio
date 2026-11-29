# Prayagraj Gharia — Developer Portfolio

A modern, interactive portfolio website built with React, featuring a unique **Terminal Genesis** dark theme with neon green accents, interactive skill filtering, and smooth Framer Motion animations.

🔗 **Live:** _Coming soon_

---

## Tech Stack

| Category | Technologies |
|---|---|
| **Framework** | React 18, Vite |
| **Routing** | React Router v7 |
| **Animations** | Framer Motion |
| **Styling** | CSS (custom properties for dark/light theming) |
| **Libraries** | React Parallax Tilt, React Type Animation, React Scroll, React Icons |

## Features

- **Dark / Light Theme Toggle** — CSS custom properties switch the entire palette
- **Interactive Skills Section** — Filter by category (Backend, Frontend, Databases and Analytics, Development Tools and Practices, AI-assisted Development, Additional Familiarity) with animated card transitions
- **Alternating Career Timeline** — Left-right zigzag layout with glowing neon dots
- **Typewriter Hero** — Cycles through the role and engineering focus areas.
- **Green Cursor Glow** — Mouse-following radial gradient on the hero section
- **Custom Neon Cursor** — SVG-based green dot cursor site-wide
- **Parallax Tilt Cards** — 3D hover effect on About and Skills cards
- **Projects Page** — `/projects` route with a showcase ready for new projects
- **Blogs Page** — `/blogs` route for future writings and articles
- **Resume** — PDF served at `/Prayagraj_Gharia_Main_Resume.pdf`, linked in the hero, About section, and navbar
- **CRT Scanline Overlay** — Subtle retro monitor effect on the hero
- **Responsive** — Mobile-friendly with hamburger nav and single-column layouts

## Project Structure

```
src/
├── components/
│   ├── layout/          # Navbar, Footer, StackCard
│   └── sections/        # Hero, About, Skills, Experience, Contact, Projects
├── css/                 # Separated CSS files for each component
├── data/                # Skills, experience, and projects data
├── hooks/               # useScrollReveal, useTheme
├── pages/               # HomePage, ProjectsPage, BlogsPage
└── styles/              # Global CSS (index.css) and theme constants
```

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Production build
npm run build
```

## Author

**Prayagraj Gharia**
- [LinkedIn](https://www.linkedin.com/in/prayag-gharia/)
- [GitHub](https://github.com/prayaggharia)
- prayag.gharia98@gmail.com
