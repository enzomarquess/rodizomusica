# Overview

This is a modern music streaming web application built with React and Express.js. The application allows users to browse, play, and manage a music library with features like audio playback controls, track listing, and library statistics. The app uses a dark theme design with modern UI components and provides a responsive experience across different devices.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and caching
- **UI Components**: Radix UI primitives with shadcn/ui component library for consistent, accessible design
- **Styling**: Tailwind CSS with CSS variables for theming and responsive design
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture
- **Server**: Express.js with TypeScript for API endpoints and static file serving
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Schema Validation**: Zod schemas for runtime type validation
- **File Processing**: Built-in music file scanning and metadata extraction
- **Development**: Hot module replacement and error overlay for development experience

## Data Storage
- **Database**: PostgreSQL with Drizzle ORM migrations
- **Schema Design**: Separate tables for users and tracks with proper indexing
- **Storage Strategy**: In-memory storage implementation with interface for easy database switching
- **File Storage**: Local file system for music files in public/music directory

## Audio System
- **Audio Engine**: Native HTML5 Audio API for cross-browser compatibility
- **Playback Features**: Play/pause, seeking, volume control, and progress tracking
- **Audio Formats**: MP3 file support with metadata parsing from filenames
- **Real-time Updates**: Custom hooks for audio state management and UI synchronization

## Authentication & Session Management
- **Session Storage**: PostgreSQL-based session storage using connect-pg-simple
- **User Management**: Basic user creation and retrieval system
- **Security**: Prepared for authentication implementation with user schema

# External Dependencies

## Database & ORM
- **Neon Database**: Serverless PostgreSQL provider (@neondatabase/serverless)
- **Drizzle ORM**: Type-safe database toolkit with migration support
- **connect-pg-simple**: PostgreSQL session store for Express sessions

## UI & Styling
- **Radix UI**: Comprehensive set of accessible React components
- **Tailwind CSS**: Utility-first CSS framework for styling
- **shadcn/ui**: Pre-built component library with consistent design patterns
- **Lucide React**: Icon library for UI elements

## Development Tools
- **Vite**: Build tool with development server and hot reload
- **TypeScript**: Static type checking and enhanced developer experience
- **ESBuild**: Fast JavaScript bundler for production builds
- **Replit Integration**: Development environment plugins for Replit platform

## Runtime Libraries
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Form handling with validation
- **date-fns**: Date manipulation and formatting utilities
- **clsx & tailwind-merge**: Utility functions for conditional CSS classes