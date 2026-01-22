# Hassan Sadiq Portfolio Website

## Overview
A professional portfolio website for Hassan Sadiq, a Vaughan, Ontario-based IT freelancer specializing in custom web development, Azure cloud engineering, and IT solutions.

## Project Architecture

### Frontend
- **Framework**: React 19 with TypeScript
- **Routing**: Wouter (lightweight routing)
- **Styling**: Tailwind CSS v4 with custom design system
- **UI Components**: Radix UI + shadcn/ui
- **State Management**: TanStack Query for server state
- **Forms**: React Hook Form + Zod validation

### Backend
- **Runtime**: Node.js with Express
- **Database**: PostgreSQL (Neon-backed via Replit)
- **ORM**: Drizzle ORM
- **API**: RESTful endpoints prefixed with `/api`

### Design System
- **Typography**: 
  - Headings: Outfit (modern, geometric)
  - Body: Inter (highly legible)
- **Color Palette**:
  - Primary: Deep Navy (#0F172A) - Trust & professionalism
  - Accent: Electric Blue (#0EA5E9) - Energy & technology
  - Background: Clean whites/light grays
- **Aesthetic**: "Digital Engineering" - professional, trustworthy, tech-forward

## Pages
1. **Home** (`/`) - Hero, services teaser, featured projects, testimonials, CTA
2. **Portfolio** (`/portfolio`) - Detailed case studies for 3 client projects
3. **Services** (`/services`) - 5 service offerings with pricing
4. **About** (`/about`) - Bio and values
5. **Contact** (`/contact`) - Contact form with backend integration

## Features

### Contact Form
- Form validation using Zod
- Backend API endpoint: `POST /api/contact`
- Database storage of submissions
- Admin view: `GET /api/contact/submissions`

**Note**: Email integration (Resend) was proposed but user declined. Contact submissions are stored in the database. To add email notifications later, set up Resend connector or store API keys as secrets.

## Database Schema

### Tables
- `users` - User authentication (placeholder for future admin features)
- `contact_submissions` - Contact form submissions with name, email, service, message, timestamp

## Recent Changes (2026-01-22)
- Enhanced hero section with specialized tagline and value props with icons
- Added tiered web development packages (Basic $500, Standard $1,200, Premium $2,500+)
- Added maintenance and support plans section ($75-$150/month)
- Added quantitative metrics to portfolio case studies (conversion rates, load times)
- Enhanced About page with photo placeholder, "My Journey" story, and Skills badges
- Improved Contact page with consultation booking card and multiple contact methods
- Added "Trusted By" client logos section and trust badges to Home page
- Implemented dynamic SEO meta tags using custom useSEO hook across all pages
- Added email signup form in footer for lead generation
- Integrated Resend email service for contact form notifications

## Previous Changes (2026-01-20)
- Added visual mockups for all 3 portfolio projects
- Implemented testimonials section on home page
- Added LinkedIn icon to footer
- Enhanced styling with hover effects and transitions
- Implemented full-stack contact form with PostgreSQL persistence
- Set up database schema and storage layer

## Environment Variables
- `DATABASE_URL` - PostgreSQL connection string (auto-provisioned by Replit)
- Other database vars: `PGPORT`, `PGUSER`, `PGPASSWORD`, `PGDATABASE`, `PGHOST`

## Development
- Run `npm run dev` to start the development server
- Frontend served on port 5000
- Backend API available at `/api/*`
- Database schema updates: `npm run db:push`

## Future Enhancements
- Add email notifications for contact form submissions (integrate Resend or similar)
- Implement admin authentication to view contact submissions securely
- Add analytics tracking
- SEO optimization with sitemap.xml
