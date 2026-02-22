# Hassan Sadiq Portfolio

## Overview
Personal brand portfolio for Hassan Sadiq, a full-stack developer. Dark-mode-first aesthetic, mobile-responsive, built with React + Express + PostgreSQL.

## Architecture
- **Frontend**: React + Tailwind CSS + Shadcn UI (wouter routing, TanStack Query)
- **Backend**: Express.js with PostgreSQL (Drizzle ORM)
- **Database**: contacts table (lead capture), blog_posts table (blog content)
- **Styling**: Dark-mode-first with Inter font, Shadcn component library

## Project Structure
- `client/src/pages/Home.tsx` - Main single-page with all sections (Hero, Portfolio, Services, About, Testimonials, Blog Preview, Contact)
- `client/src/pages/ProjectDetail.tsx` - Individual project case study page
- `client/src/pages/Blog.tsx` - Blog listing page
- `client/src/pages/BlogPost.tsx` - Individual blog post page
- `client/src/components/Navigation.tsx` - Fixed top nav with mobile menu
- `client/src/components/Footer.tsx` - Site footer
- `client/src/data/projects.ts` - Hardcoded project data (4 projects)
- `client/src/data/services.ts` - Service tier pricing data (3 tiers)
- `client/src/data/testimonials.ts` - Client testimonials data
- `shared/schema.ts` - Database schema (contacts, blogPosts)
- `server/routes.ts` - API routes (/api/contacts, /api/blog-posts)
- `server/storage.ts` - Database storage interface
- `server/db.ts` - Database connection

## Routes
- `/` - Home page (all sections)
- `/projects/:slug` - Project detail
- `/blog` - Blog listing
- `/blog/:slug` - Blog post detail

## API Endpoints
- `POST /api/contacts` - Submit contact form
- `GET /api/blog-posts` - List blog posts
- `GET /api/blog-posts/:slug` - Get single blog post

## Recent Changes
- 2026-02-22: Initial build of complete portfolio with all features
