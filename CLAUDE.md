# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Massoftware is a **landing page application** built with Angular 20.3 featuring Server-Side Rendering (SSR) via Netlify and Netlify Angular Runtime. It showcases the company's AI-first software development services with multi-language support (Spanish and English).

## Quick Commands

```bash
# Development server - runs on http://localhost:4200 with hot reload
npm start

# Build for production (includes SSR)
npm run build

# Run unit tests (Karma + Jasmine)
npm test

# Watch mode - rebuilds on file changes
npm run watch

# Serve the SSR build locally
npm run serve:ssr:massoftware
```

## Architecture & Structure

### High-Level Design

The application follows a **component-based architecture** with standalone components (Angular's modern approach):

```
src/app/
├── components/          # Page section components (hero, services, process, etc.)
├── layout/              # Layout components (header, footer)
├── services/            # Shared services (language service for i18n)
├── app.ts               # Root component combining all sections
├── app.routes.ts        # Client-side routing configuration
├── app.config.ts        # Angular configuration for CSR
├── app.config.server.ts # Angular configuration for SSR
└── server.ts            # Express server for SSR
```

### Key Components

- **Header & Footer**: Layout wrapper with navigation and language toggle
- **Hero**: Main banner with AI-First messaging
- **Portfolio**: Client showcase section
- **Process**: 4-step development methodology visualization
- **Services**: Three core service offerings (Web Ecosystems, Mobile Apps, Custom Software)
- **Projects**: Project showcase
- **Contact**: Lead generation form with service selection

All components are **standalone** and imported directly into `app.ts` root component.

### Services

**LanguageService** (`src/app/services/language.service.ts`): Centralized i18n service
- Manages current language state (`idiomaActual: 'es' | 'en'`)
- Contains all Spanish and English translations in a single `traducciones` object
- Exposes translations via `t` getter (e.g., `this.langService.t.header.inicio`)
- Toggle with `toggleLanguage()`

## Language & i18n

All text content is managed through `LanguageService`. To add new text:

1. Add the string to both `es` and `en` objects in `LanguageService.traducciones`
2. Reference via `this.langService.t.[section].[key]` in components
3. Use Angular interpolation: `{{ langService.t.section.key }}`

Current sections: header, hero, portfolio, process, services, contact, footer

## Build & Deployment

### SSR Configuration

- **SSR Entry**: `src/server.ts` - Express server setup
- **Outputs**: 
  - Browser bundle: `dist/massoftware/browser/`
  - Server bundle: `dist/massoftware/server/`
- **Netlify Integration**: Configured via `netlify.toml` to publish the browser bundle
- Uses `@netlify/angular-runtime` for Netlify's serverless SSR environment

### Production Build

- Budgets enforced: 500kB initial / 1MB max for bundles, 4kB/8kB for component styles
- All output hashing enabled for cache busting
- Builds to `dist/massoftware/` directory

## Testing

- **Test Runner**: Karma with Jasmine
- **Test Files**: Colocated with components as `.spec.ts` files
- **Coverage**: Run `npm test` to execute all tests with Chrome launcher
- Each component has a basic spec file template

## Code Conventions

- **Language**: TypeScript with strict typing enforced
- **Formatting**: Prettier with custom config (100 char width, single quotes, Angular template parser)
- **Component Style**: Standalone Angular 20 components (no NgModule)
- **Styling**: Component-scoped CSS files (one per component)
- **Imports**: Use relative paths for local imports, absolute for node_modules

### EditorConfig

Settings defined in `.editorconfig` - indent style: spaces, 2-space indentation

## Common Development Tasks

### Running a Single Test
```bash
ng test --watch --browsers=Chrome --include='**/contact.spec.ts'
```

### Adding a New Component Section

1. Generate with Angular CLI: `ng generate component components/your-component`
2. Add English & Spanish text to `LanguageService.traducciones`
3. Import the component in `app.ts` imports array
4. Add to the template in `app.html` if it's a page section
5. Write component spec tests

### Modifying Translations

Edit `src/app/services/language.service.ts` directly - the interface `AppTexts` provides TypeScript validation that both languages have matching structure.

### Building for Production

```bash
npm run build
```

The build automatically:
- Minifies and optimizes code
- Generates SSR bundles
- Creates sourcemaps for debugging
- Applies output hashing for cache busting

Netlify automatically deploys from `dist/massoftware/browser/` on push.

## Important Files to Know

- `src/app/app.ts` - Root component, imports all page sections
- `src/app/services/language.service.ts` - All UI text content
- `src/styles.css` - Global styles
- `angular.json` - Build configuration, budgets, asset handling
- `netlify.toml` - Deployment configuration
- `tsconfig.app.json` - TypeScript settings for application code

## Notes

- The application is primarily a **static landing page** served via SSR - no dynamic backend required
- Forms (contact form) are ready for integration with backend services
- Components use Angular's modern reactive APIs (`signal()` for state)
- No external component libraries are used - all styling is custom CSS
