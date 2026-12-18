# Project Technical Documentation

## 1. Project Overview

This project is a personal portfolio website developed to showcase frontend development skills, projects, experience, services, and contact information.

## 2. Technology Stack

- React
- TypeScript
- JavaScript
- HTML5
- CSS3
- Vite
- React Router
- Lucide React
- React Icons

## 3. Project Architecture

The application follows a component-based architecture.

### Main Application Files

- `main.tsx` — Application entry point and BrowserRouter setup.
- `App.tsx` — Main application component and route configuration.
- `index.css` — Imports the application's stylesheets.

### Components

The `components/` directory contains reusable interface components.

- `Navbar.tsx`
- `ThemeToggle.tsx`
- `LoadingScreen.tsx`
- `CustomCursor.tsx`

### Sections

The `sections/` directory contains the main website sections and pages.

- Hero
- About
- Skills
- Experience
- Projects
- Services
- Blog
- Blog Details
- Testimonials
- Contact
- Footer
- Not Found

### Hooks

The `hooks/` directory contains reusable React hooks.

- `useScrollReveal.ts`

### Data

The `data/` directory stores application data.

- `blogData.ts`

### Styles

The `styles/` directory contains separate CSS files for different website sections and features.

## 4. Routing

React Router is used for client-side navigation.

Current routes:

- `/` — Home Page
- `/blog/:id` — Blog Details Page
- `*` — Not Found Page

Blog Details and Not Found pages use React lazy loading.

## 5. Theme Management

The website supports Dark and Light themes.

The selected theme is stored in browser localStorage using the key:

`portfolio-theme`

The saved theme is applied during application initialization.

## 6. Performance Features

- Lazy loading for selected routes
- Production build optimization through Vite
- Separated stylesheet organization
- Component-based application structure

## 7. SEO and Accessibility

The project includes:

- Page metadata
- Open Graph metadata
- Twitter Card metadata
- Canonical URL configuration
- Sitemap
- Robots.txt
- Accessibility improvements

## 8. Development Setup

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

Create production build:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## 9. Future Improvements

- Deploy the portfolio website.
- Connect the custom domain.
- Add the live website URL.
- Update project showcase links.
- Add website screenshots.

## 10. Author

Jony Khan

Frontend Developer