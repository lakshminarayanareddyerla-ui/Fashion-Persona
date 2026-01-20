# Replit.md

## Overview

This is a personal portfolio website for Lakshmi Narayana Reddy, designed as a luxury fashion-inspired showcase. The application features a React frontend with a dark, elegant aesthetic and an Express backend with PostgreSQL database for content management. It includes pages for bio/about information, career history, a photo gallery, contact form, and an admin panel for content management.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom luxury dark theme (black/grey palette)
- **UI Components**: Shadcn/ui component library with Radix UI primitives
- **Animations**: Framer Motion for page transitions and scroll-triggered animations
- **State Management**: TanStack React Query for server state and caching
- **Forms**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express 5
- **Language**: TypeScript with ESM modules
- **API Design**: RESTful endpoints under `/api/` prefix
- **Session Management**: Express-session for admin authentication
- **Build Process**: Custom build script using esbuild for server bundling and Vite for client

### Data Storage
- **Database**: PostgreSQL via Drizzle ORM
- **Schema Location**: `shared/schema.ts` with two tables:
  - `profile`: Stores personal information (name, bio, height, location, salary, education, family details as JSONB)
  - `gallery_items`: Stores portfolio images with categories and captions
- **Migrations**: Drizzle-kit with `db:push` command for schema sync

### Authentication
- **Admin Panel**: Simple password-based authentication stored in `ADMIN_PASSWORD` environment variable
- **Session**: HTTP-only cookies with 24-hour expiration
- **Middleware**: `requireAdmin` middleware protects admin-only endpoints

### Development vs Production
- **Development**: Vite dev server with HMR, served through Express middleware
- **Production**: Static files served from `dist/public`, server bundled to `dist/index.cjs`

## External Dependencies

### Database
- **PostgreSQL**: Required, connection via `DATABASE_URL` environment variable
- **Drizzle ORM**: Database abstraction with type-safe queries
- **connect-pg-simple**: PostgreSQL session store (available but not configured)

### Environment Variables Required
- `DATABASE_URL`: PostgreSQL connection string
- `ADMIN_PASSWORD`: Password for admin panel access
- `SESSION_SECRET`: Secret for session encryption (optional, has fallback)

### Third-Party Libraries
- **@tanstack/react-query**: Server state management
- **framer-motion**: Animation library
- **zod**: Runtime type validation
- **drizzle-zod**: Schema-to-Zod type generation
- **lucide-react**: Icon library

### Replit-Specific Integrations
- `@replit/vite-plugin-runtime-error-modal`: Error overlay in development
- `@replit/vite-plugin-cartographer`: Development tooling
- `@replit/vite-plugin-dev-banner`: Development banner