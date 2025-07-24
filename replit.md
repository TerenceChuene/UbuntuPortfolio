# replit.md

## Overview

This is a full-stack web application built with a modern React frontend and Express.js backend, featuring an Ubuntu desktop-like portfolio interface. The application uses TypeScript throughout, with a monorepo structure containing shared types and schemas.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for development and production builds
- **UI Framework**: shadcn/ui components with Radix UI primitives
- **Styling**: Tailwind CSS with custom Ubuntu-themed design system
- **State Management**: TanStack Query for server state, React hooks for local state
- **Routing**: Wouter for client-side routing

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Runtime**: Node.js with ES modules
- **Development**: tsx for TypeScript execution in development
- **Production**: esbuild for bundling server code

### Desktop Interface
The application simulates an Ubuntu desktop environment with:
- Window management system with draggable, resizable windows
- Application dock with launching capabilities
- Top bar with system information and Activities overlay
- Context menus and desktop interactions
- Terminal emulator with custom command system
- File manager with simulated file system

## Key Components

### Window Management
- Custom window manager supporting multiple application windows
- Drag and drop functionality for window positioning
- Window controls (minimize, maximize, close)
- Z-index management for window stacking

### Applications
- **Terminal**: Interactive terminal with custom command system
- **File Manager**: Navigable file system with portfolio content
- **About Me**: Portfolio information display
- **Browser/Editor**: Placeholder applications for future expansion

### Data Layer
- In-memory storage implementation for development
- Drizzle ORM configured for PostgreSQL (ready for database integration)
- Shared schema definitions between client and server

## Data Flow

1. **Client Requests**: React components use TanStack Query for API calls
2. **Server Processing**: Express routes handle requests and interact with storage layer
3. **Storage Layer**: Currently uses in-memory storage, configured for PostgreSQL migration
4. **Response Handling**: JSON responses with error handling middleware

## External Dependencies

### Core Dependencies
- **Database**: Neon PostgreSQL (configured but not actively used)
- **UI Components**: Radix UI primitives for accessible components
- **Form Handling**: React Hook Form with Zod validation
- **Date Utilities**: date-fns for date manipulation

### Development Tools
- **TypeScript**: Full type safety across the stack
- **ESLint/Prettier**: Code quality and formatting (implied)
- **Drizzle Kit**: Database schema management and migrations

### Styling and Assets
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library
- **Custom CSS Variables**: Ubuntu-themed color system

## Deployment Strategy

### Development
- Vite dev server for frontend with HMR
- tsx for running TypeScript server code
- Concurrent development with Vite middleware integration

### Production Build
- Vite builds optimized React bundle to `dist/public`
- esbuild bundles server code to `dist/index.js`
- Single Node.js process serves both static files and API

### Environment Configuration
- Environment variables for database connection
- Replit-specific optimizations and development tools
- Production/development mode switching

### Database Strategy
- Drizzle ORM configured for PostgreSQL
- Migration system ready for schema changes
- Current implementation uses in-memory storage for rapid development
- Easy transition to PostgreSQL when database is provisioned

The application is designed as a portfolio showcase with an interactive Ubuntu desktop interface, demonstrating both technical skills and creative presentation. The architecture supports easy extension with additional applications and real database integration.