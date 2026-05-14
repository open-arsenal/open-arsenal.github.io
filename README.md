# 🚀 Air Force Open Architectures Website

This repository contains the source code for a modern, high-tech, and glassmorphic website designed to showcase **Open Architectures** in the Air Force, Joint, and international defense communities. It highlights initiatives like the **Agile Mission Suite Government Reference Architecture (AMS GRA)**, **Autonomy GRA (A-GRA)**, and other standards that improve agility, interoperability, and lethality.

![Website Preview](public/images/website-preview.gif)

## 📋 Table of Contents

- [🚀 Air Force Open Architectures Website](#-air-force-open-architectures-website)
  - [📋 Table of Contents](#-table-of-contents)
  - [🏗️ Repository Structure](#️-repository-structure)
  - [🖋️ Editing and Adding Content](#️-editing-and-adding-content)
    - [The Data Layer vs. Content Layer](#the-data-layer-vs-content-layer)
    - [Adding a New Page](#adding-a-new-page)
  - [🔥 Prometheus Flame Section](#-prometheus-flame-section)
  - [📰 News \& Milestones Feature](#-news--milestones-feature)
    - [Inserting into a Page](#inserting-into-a-page)
  - [🌓 Dark/Light Mode](#-darklight-mode)
  - [🛠️ Build and Development Tools](#️-build-and-development-tools)
    - [Quick Start for Developers](#quick-start-for-developers)
    - [Best Practices (Architectural Guidelines)](#best-practices-architectural-guidelines)
  - [📦 Standalone Export (Local Sharing)](#-standalone-export-local-sharing)
    - [How to generate a portable version:](#how-to-generate-a-portable-version)
  - [🚢 Synchronizing and Auto-Deployment (CI/CD)](#-synchronizing-and-auto-deployment-cicd)

## 🏗️ Repository Structure

The project is built with **[Astro](https://astro.build/)**, a modern web framework for content-driven websites.

- `src/` - The core source code.
  - `components/` - Reusable UI components.
    - `graphics/` - Theme-aware SVG components and diagrams.
  - `content/` - Long-form markdown content (`.mdx`) for architecture pages.
  - `data/` - **The Source of Truth**. Structured TypeScript/JSON files for navigation, news, and Prometheus timelines.
  - `layouts/` - Shared page layouts (e.g., `Layout.astro`).
  - `pages/` - Individual website pages (Astro routing).
  - `styles/` - Global CSS tokens and section-specific themes (e.g., `prometheus-theme.css`).
- `public/` - Static assets such as images and fonts.

## 🖋️ Editing and Adding Content

This website separates **structure** (how the page looks) from **data** (the text and facts).

### The Data Layer vs. Content Layer

| Feature                 | File Location            | Type    |
| :---------------------- | :----------------------- | :------ |
| **Navigation Menu**     | `src/data/navigation.ts` | Data    |
| **News Articles**       | `src/data/news.json`     | Data    |
| **Prometheus Timeline** | `src/data/prometheus.ts` | Data    |
| **Architecture Prose**  | `src/content/*.mdx`      | Content |
| **Global Styles**       | `src/styles/global.css`  | Styles  |

### Adding a New Page
1.  **Create Content**: Add a new `.mdx` file in `src/content/`.
2.  **Create Route**: Add a new `.astro` file in `src/pages/`. Use `autonomy.astro` as a template.
3.  **Update Nav**: Add the new link to `src/data/navigation.ts`.

## 🔥 Prometheus Flame Section

The **Prometheus Flame** page is a high-visibility sub-section with its own visual language.

- **Theme**: Controlled by `src/styles/prometheus-theme.css`.
- **Timeline**: The vertical program timeline is powered by `timelineTrials` in `src/data/prometheus.ts`.
- **FAQ**: Questions and answers are also managed in `src/data/prometheus.ts`.

To update the timeline, simply append a new object to the `timelineTrials` array. The component handles sorting and highlighting automatically.

## 📰 News & Milestones Feature

The website includes a custom dynamic **News Section** powered by `src/data/news.json`.

### Inserting into a Page
```astro
---
import NewsSection from "../components/NewsSection.astro";
---
<NewsSection category="autonomy" title="Latest Milestones" />
```

## 🌓 Dark/Light Mode

The design uses a data-attribute system (`data-theme="dark"`) on the root element. 
- **Persistence**: Saved to `localStorage`.
- **CSS Variables**: Always use variables (e.g., `var(--accent)`) instead of hex codes to ensure compatibility with both modes.

## 🛠️ Build and Development Tools

### Quick Start for Developers

1.  **Install Node.js**: Ensure you have Node.js 22+ installed.
2.  **Clone & Install**:
    ```bash
    git clone https://your-repository-url.git
    cd open-arsenal-website
    npm install
    ```
3.  **Development Mode**:
    ```bash
    npm run dev
    ```
    Open `http://localhost:4321` to see your changes in real-time.

4.  **Production Build**:
    ```bash
    npm run build
    npm run preview
    ```

### Best Practices (Architectural Guidelines)
- **Modularity**: Keep components small and focused.
- **Data First**: If content repeats or changes frequently, move it to `src/data/`.
- **Graphics**: Use SVG components in `src/components/graphics/` for diagrams to maintain high resolution and theme awareness.

## 📦 Standalone Export (Local Sharing)

If you need to share the website as a folder that works without a web server (e.g., via email, thumb drive, or direct file sharing), use the portability script. 

By default, modern websites use "root-relative" paths that break when opened directly from the file system. Our script fixes this by inlining CSS and converting paths to be relative.

### How to generate a portable version:

To generate a portable `dist` folder and create dated `.zip` archives of both the website and the source code, run:

```bash
npm run build:export-standalone-zips
```

This will:
1. Build the project using Astro.
2. Run the portability script to fix paths for local viewing.
3. Generate two zip files in the `builds/` directory for easy sharing.

## 🚢 Synchronizing and Auto-Deployment (CI/CD)

The repository is pre-configured for automatic deployment:
- **GitHub**: Deploys to GitHub Pages via `.github/workflows/deploy.yml`.
- **GitLab**: Deploys to GitLab Pages via `.gitlab-ci.yml`.

Ensure `astro.config.mjs` has the correct `site` and `base` URL for your hosting environment.

---
*Open by Design • Agile by Default*

