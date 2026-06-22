# Fabillo Portfolio - Agent Context

## Project Overview
Static portfolio website for "Kathleen W" - Web & Mobile Developer. Pure HTML/CSS, no frameworks, no build step.

## Structure
```
css/
├── index.html    # Main HTML file (31KB)
├── style.css     # Stylesheet (27KB)
└── AGENTS.md     # This file
```

## Key Features
- Single-page portfolio with sections: Hero, About, Skills, Projects, Experience, Contact
- CSS custom properties for theming
- Smooth scroll navigation
- Typed text animation in hero
- Responsive design with mobile menu toggle
- Project cards with hover effects
- Contact form (mailto: link)
- No JavaScript frameworks - vanilla JS only for interactions

## Development
- Open `index.html` directly in browser
- No build, dev server, or dependencies needed
- Edit `style.css` for styling changes
- Edit `index.html` for content/structure changes

## CSS Architecture
- Custom properties in `:root` for all colors, spacing, typography
- Mobile-first responsive breakpoints
- BEM-like class naming convention
- CSS Grid + Flexbox for layouts
- Animations via `@keyframes` and transitions

## Common Tasks
| Task | Approach |
|------|----------|
| Add section | Add `<section>` in HTML, style in CSS |
| Change colors | Modify `--color-*` variables in `:root` |
| Add project | Duplicate `.project-card` in HTML |
| Modify typography | Update `--font-*` and text size variables |