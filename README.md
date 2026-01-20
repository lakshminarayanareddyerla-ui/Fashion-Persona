# Personal Portfolio Website

A luxury-themed personal portfolio and professional profile website built with modern web technologies. Features an elegant dark aesthetic inspired by high-end fashion brands, with smooth animations, video backgrounds, and a comprehensive admin panel for content management.

## Live Demo

[View Live Site](https://fashion-persona--lakshminaray170.replit.app/)

## Features

### Public Pages
- **Home** - Cinematic video background with 3-column mosaic layout, elegant typography, and call-to-action
- **About/Bio** - Professional profile with education, career history, family information, and detailed bio data
- **Gallery** - Curated photo showcase with category filtering (Fashion, Lifestyle, Professional, Events)
- **Contact** - Functional contact form with form validation and message storage

### Admin Panel
- Password-protected authentication with session management
- Profile editor for updating personal information
- Gallery management (add/edit/delete photos with categories)
- Contact message inbox with read/unread status and deletion

### Technical Highlights
- Responsive design optimized for all screen sizes
- Smooth page transitions and scroll-triggered animations
- Lazy loading with shimmer skeleton placeholders
- RESTful API architecture
- PostgreSQL database with type-safe ORM queries

## Tech Stack

### Frontend
| Technology | Purpose |
|------------|---------|
| React 18 | UI library with functional components and hooks |
| TypeScript | Type-safe JavaScript for better developer experience |
| Tailwind CSS | Utility-first CSS framework for rapid styling |
| Framer Motion | Production-ready animation library |
| Wouter | Lightweight client-side routing (2KB) |
| TanStack React Query | Server state management and caching |
| React Hook Form | Performant form handling with validation |
| Zod | TypeScript-first schema validation |
| Shadcn/ui | Accessible component library built on Radix UI |
| Lucide React | Modern icon library |

### Backend
| Technology | Purpose |
|------------|---------|
| Node.js | JavaScript runtime environment |
| Express 5 | Minimal and flexible web application framework |
| TypeScript | Type-safe server-side code |
| Drizzle ORM | Lightweight TypeScript ORM for PostgreSQL |
| express-session | Session management for authentication |

### Database
| Technology | Purpose |
|------------|---------|
| PostgreSQL | Relational database for data persistence |
| Drizzle Kit | Database migration and schema management |

### Build Tools
| Technology | Purpose |
|------------|---------|
| Vite | Next-generation frontend build tool |
| esbuild | Extremely fast JavaScript bundler for server |
| TSX | TypeScript execution for development |

## Project Structure

```
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── lib/            # Utility functions and API client
│   │   └── pages/          # Page components (Home, About, Gallery, Contact, Admin)
│   └── index.html
├── server/                 # Backend Express application
│   ├── routes.ts           # API route definitions
│   ├── storage.ts          # Database operations layer
│   └── index.ts            # Server entry point
├── shared/                 # Shared code between frontend and backend
│   └── schema.ts           # Database schema and TypeScript types
├── public/                 # Static assets (images, videos)
└── package.json
```

## Database Schema

### Profile Table
Stores personal information including name, bio, contact details, education, and family information (as JSONB for flexibility).

### Gallery Items Table
Stores portfolio images with categories, captions, display order, and featured status.

### Contact Messages Table
Stores contact form submissions with sender info, message content, read status, and timestamps.

## Getting Started

### Prerequisites
- Node.js 18+ 
- PostgreSQL database

### Installation

1. Clone the repository
```bash
git clone https://github.com/yourusername/portfolio.git
cd portfolio
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```bash
# Create a .env file with:
DATABASE_URL=your_postgresql_connection_string
ADMIN_PASSWORD=your_admin_password
SESSION_SECRET=your_session_secret
```

4. Push database schema
```bash
npm run db:push
```

5. Start development server
```bash
npm run dev
```

The application will be available at `http://localhost:5000`

### Production Build

```bash
npm run build
npm start
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/profile | Get profile data |
| PUT | /api/profile | Update profile (admin) |
| GET | /api/gallery | Get all gallery items |
| POST | /api/gallery | Add gallery item (admin) |
| PUT | /api/gallery/:id | Update gallery item (admin) |
| DELETE | /api/gallery/:id | Delete gallery item (admin) |
| POST | /api/messages | Submit contact form |
| GET | /api/messages | Get all messages (admin) |
| PATCH | /api/messages/:id/read | Mark message as read (admin) |
| DELETE | /api/messages/:id | Delete message (admin) |
| POST | /api/auth/login | Admin login |
| POST | /api/auth/logout | Admin logout |
| GET | /api/auth/check | Check auth status |

## Design Philosophy

The design follows a luxury fashion brand aesthetic:
- **Color Palette**: Deep blacks, rich greys, and crisp whites
- **Typography**: Playfair Display for headings, DM Sans for body text
- **Layout**: Generous whitespace with sharp, clean edges
- **Interactions**: Subtle hover effects and smooth transitions
- **Media**: High-quality imagery with cinematic video backgrounds

## Author

**Lakshmi Narayana Reddy**
- LinkedIn: [Your LinkedIn Profile]
- Email: [Your Email]

## License

This project is open source and available under the [MIT License](LICENSE).
