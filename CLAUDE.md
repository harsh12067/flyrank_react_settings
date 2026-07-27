# CLAUDE.md Guidelines

This file serves as a guide for Claude, Cursor, and other AI assistants working in this repository. It outlines the development stack, project structure, standard commands, and coding conventions.

## Development Stack
- **Framework**: React 18+ (Vite)
- **Styling**: Tailwind CSS
- **Programming Language**: TypeScript
- **State Management**: React Context / Zustand (optional)
- **Linting & Formatting**: ESLint + Prettier

## Commands

### Setup & Installation
```bash
npm install         # Install dependencies
```

### Development Server
```bash
npm run dev         # Start local Vite development server
```

### Production Build
```bash
npm run build       # Build the production bundle
npm run preview     # Preview the production build locally
```

### Code Quality
```bash
npm run lint        # Run ESLint check
npm run format      # Run Prettier format check / write
```

## Coding Conventions

### Naming Conventions
- **Component Files**: Use `PascalCase` (e.g., `Button.tsx`, `UserProfile.tsx`).
- **Standard Code Files**: Use `kebab-case` or `camelCase` (e.g., `use-auth.ts`, `apiClient.ts`).
- **Functions & Variables**: Use `camelCase` (e.g., `getUserData`, `isLoaded`).
- **Constants**: Use `UPPER_SNAKE_CASE` (e.g., `API_BASE_URL`, `MAX_RETRIES`).
- **CSS Classes**: Follow Tailwind utility classes; keep custom CSS class names to `kebab-case`.

### Architecture & Components
- Prefer functional components with hooks.
- Use explicit TypeScript typing for props, state, and return values (avoid `any`).
- Group components under `src/components` and hooks under `src/hooks`.
- Use absolute/aliased paths (e.g., `@/components/Button`) if configured.

### Styling Guidelines
- Write layouts responsively using Tailwind's breakpoint prefixes (`sm:`, `md:`, `lg:`, `xl:`).
- Utilize standard color variables or a theme configuration inside `tailwind.config.js`.
- Keep inline classes structured: layout (flex, grid), spacing (m, p), typography, colors, animations.
