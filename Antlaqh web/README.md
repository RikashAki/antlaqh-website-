# Antlaqh (انطلاقة)
#### Video Demo:  https://youtu.be/AC_UgZA6dOY
#### Description:
Antlaqh is a bilingual web platform built to showcase and support productive families (الأسر المنتجة) and small independent sellers. Visitors can browse storefronts, view photos and media galleries, switch interface languages, and explore curated listings through a static front-end architecture.

## Overview
Created as a CS50x Final Project, Antlaqh focuses on clear presentation, localization, and lightweight client-side interactivity without requiring a heavy backend framework.

## Key Features
- **Bilingual Support (`i18n.js`, `families-en.js`):** Switches UI copy and family/storefront data between Arabic and English.
- **Catalog & Data Modules (`families-data.js`, `extras.js`):** Structures storefront entries, product details, and interactive page enhancements.
- **Media Galleries (`photos/`):** Organizes photography, logos, and promotional clips per seller (such as Halawiz, Bloomy, Creative Touch, Lmsah, Saroona, and others).
- **External Integration (`supabase-config.js`):** Holds configuration hooks for cloud-backed features alongside local browser state.
- **Custom Styling (`style.css`, `extras.css`):** Responsive layout rules for desktop and mobile viewing.

## Project Structure
- `index.html` — Main entry page and layout structure.
- `style.css`, `extras.css` — Visual styling and layout overrides.
- `script.js`, `extras.js` — DOM behavior and interactive UI logic.
- `i18n.js`, `families-data.js`, `families-en.js` — Localization and storefront datasets.
- `supabase-config.js` — Service configuration.
- `photos/` — Seller folders containing images, branding assets, and short videos.

## Roles & Contributions
- **Project Lead, Software Engineering & System Testing:** Led architecture, core front-end implementation, localization wiring, and QA testing.
- **Collaborator (Lamar Abutair):** Contributed comments functionality and `localStorage` persistence features.

## Running Locally
Open `index.html` directly in a browser, or serve the folder with a local static server (for example, `python -m http.server 8000` in `Antlaqh web`) and visit `http://localhost:8000`.

git push
