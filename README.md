# Portfolio (Caldera design)

## Development
```bash
npm install
npm run dev
```

Edit `src/data/portfolioData.ts` (or `src/data.ts`) for all content; replace every `[bracketed]` placeholder.

## Architecture (`src/`)

```
src/
├── app/
│   ├── globals.css              # Global styles and theme tokens
│   ├── layout.tsx               # Root layout with fonts & metadata
│   └── page.tsx                 # Modular home page composing section components
├── components/
│   ├── Header.tsx               # Primary navigation and skip link
│   ├── HeroSection.tsx          # Hero banner with role, headline, intro & CTAs
│   ├── AboutSection.tsx         # About me narrative
│   ├── TechnicalExpertise.tsx   # Categorized skills grid
│   ├── ProfessionalExperience.tsx# Experience timeline and achievements
│   ├── FeaturedProjects.tsx     # Featured projects / case studies
│   ├── EngineeringApproach.tsx  # Core engineering principles
│   ├── EducationCertification.tsx# Degrees & certifications
│   ├── ContactSection.tsx       # Contact form and social links
│   ├── Footer.tsx               # Simple footer
│   └── index.ts                 # Barrel export for all components
├── data/
│   ├── portfolioData.ts         # Portfolio content and configuration
│   └── index.ts                 # Data barrel export
└── types/
    └── index.ts                 # TypeScript interfaces for portfolio data models
```
