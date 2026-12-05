<div align="center">

# Bodaballa Anil — Developer Portfolio

**A futuristic, Glassmorphism-driven developer portfolio built with React 19, TypeScript, Tailwind CSS v4, and Framer Motion.**

[![React](https://img.shields.io/badge/React-19.3-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-0055FF?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)

[View Repository](https://github.com/anilbodaballa/bodaballa-anil-portfolio) • [GitHub Profile](https://github.com/anilbodaballa/) • [LinkedIn](https://linkedin.com/in/bodaballa-anil-a60789430/)

</div>

---

## Overview

This repository houses the personal developer portfolio of **Bodaballa Anil** — **Full-Stack Developer & Cloud/DevOps Engineer**. Designed around a refined **Advanced Glassmorphism UI**, the interface pairs multi-layered translucent surfaces, `backdrop-filter` depth, and subtle ambient lighting with high-contrast typography and GPU-friendly Framer Motion animations.

---

## Design System & Visual Language

| Token / Layer | Value | Purpose |
| :--- | :--- | :--- |
| **Deep Navy** | `#050816` | Primary canvas background |
| **Dark Charcoal** | `#0B1120` | Elevated dark glass base |
| **Midnight Blue** | `#101A35` | Gradient mesh & card depth |
| **Electric Blue** | `#3B82F6` | Primary accent & interactive glow |
| **Cyan** | `#22D3EE` | Highlights, status indicators & borders |
| **Purple** | `#8B5CF6` | Secondary gradient & telemetry accents |
| **Glass Surfaces** | `rgba(255,255,255,0.04 – 0.10)` | Layered `backdrop-blur` panels |
| **Glass Borders** | `rgba(255,255,255,0.12)` | Subtle 1px translucent framing |

---

## Key Features

- **Floating Glassmorphism Navbar & Mobile Drawer**: Scroll-spy active pill (`layoutId`), `backdrop-blur-xl` translucent surface, and a slide-over mobile drawer with `Escape` and backdrop-click dismissal.
- **Hero Section**: Large display typography, rotating animated gradient role title, glass introduction card, circular multi-layered glass portrait frame, floating technology badges (`React.js`, `AWS ECS`, `Docker`, `Node.js`), and translucent social icon containers.
- **Interactive Skills Matrix**: Filterable by `All`, `Frontend`, `Backend`, `Cloud & DevOps`, `Databases`, and `Languages` with animated pill transitions, custom tech icons, and hover elevation.
- **Featured Projects & Architecture Modal**:
  - **FreshRush** — Full-Stack Grocery Delivery Platform (React, Node.js, Express, MySQL, PostgreSQL, Stripe Webhooks, Inngest, Leaflet GPS + OTP).
  - **CloudForge** — Production-Grade AWS DevOps CI/CD Infrastructure (ECS Fargate, Amazon ECR, GitHub Actions, ALB, Auto-Scaling, CloudWatch + SNS).
  - Includes custom interactive system preview graphics and an accessible (`role="dialog"`, `aria-modal="true"`) architecture breakdown modal.
- **Experience, Education & Credentials**: Vertical glassmorphism timeline for the **AWS Cloud & DevOps** virtual internship and academic background, plus an Achievements & Certifications grid.
- **Glass Contact Panel**: Glowing input focus states, one-click copy-to-clipboard for email/phone, social profile cards, and pre-addressed `mailto:` submission.
- **Accessibility & Performance**: Full `prefers-reduced-motion` support via `<MotionConfig reducedMotion="user">` and CSS media queries.

---

## Project Structure

```text
bodaballa-anil-portfolio/
├── public/
│   ├── favicon.svg              # Glassmorphic BA emblem
│   └── profile.jpg              # Portrait image
├── src/
│   ├── components/
│   │   ├── BackgroundEffects.tsx # Ambient orbs, grid, parallax & particles
│   │   ├── ContactSection.tsx    # Glass contact form & copy-to-clipboard
│   │   ├── Footer.tsx            # Minimal glass footer
│   │   ├── HeroSection.tsx       # Hero typography, glass portrait & badges
│   │   ├── Navbar.tsx            # Floating glass navbar & mobile drawer
│   │   ├── ProjectsSection.tsx   # Project cards, previews & modal
│   │   ├── SkillsSection.tsx     # Filterable glass skill cards
│   │   ├── TechIcons.tsx         # Tech & brand SVG icons
│   │   └── TimelineSection.tsx   # Experience, education & certifications
│   ├── data/
│   │   └── portfolioData.ts      # Structured portfolio content
│   ├── App.tsx                   # Root layout & MotionConfig
│   ├── index.css                 # Glassmorphism utilities & theme tokens
│   └── main.tsx                  # React entry point
├── index.html
├── package.json
└── vite.config.ts
```

---

## Getting Started

### Prerequisites

- **Node.js** `>= 20`
- **npm** `>= 10`

### Installation & Local Development

```bash
# Clone the repository
git clone https://github.com/anilbodaballa/bodaballa-anil-portfolio.git
cd bodaballa-anil-portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

### Production Build & Lint

```bash
# Type-check and build for production
npm run build

# Run oxlint
npm run lint

# Preview production build locally
npm run preview
```

---

## Contact

- **Name**: Bodaballa Anil
- **Email**: [anilbodaballa5@gmail.com](mailto:anilbodaballa5@gmail.com)
- **GitHub**: [github.com/anilbodaballa](https://github.com/anilbodaballa/)
- **LinkedIn**: [linkedin.com/in/bodaballa-anil-a60789430](https://linkedin.com/in/bodaballa-anil-a60789430/)
