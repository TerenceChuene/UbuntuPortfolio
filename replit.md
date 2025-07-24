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
- Responsive window management system with draggable, resizable windows
- Mobile-responsive application dock with launching capabilities
- Enhanced top bar with real device vitals and system information
- Context menus and desktop interactions (desktop only)
- Terminal emulator with extensive Linux command system
- File manager with simulated file system
- Real-time system monitoring and device information display
- Fully responsive design supporting both desktop and mobile devices

## Key Components

### Window Management
- Custom window manager supporting multiple application windows
- Drag and drop functionality for window positioning
- Window controls (minimize, maximize, close)
- Z-index management for window stacking

### Applications
- **Terminal**: Interactive terminal with custom Linux commands and Easter eggs
- **File Manager**: Navigable file system with portfolio content
- **About Me**: Detailed portfolio information display
- **System Monitor**: Real-time device vitals and system information display
- **Task Manager**: Process monitoring with CPU/memory usage simulation
- **Calculator**: Fully functional calculator with Ubuntu-style design
- **Browser/Editor/Settings**: Placeholder applications for future expansion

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

## Recent Changes

### Comprehensive Mobile Optimization (January 2025)
- Completely redesigned TopBar for mobile with smaller icons, hidden CPU/memory indicators, and optimized spacing
- Enhanced Dock with improved mobile layout, better spacing, and touch-friendly interactions
- Optimized Activities Overlay with responsive search bar, mobile-friendly app grid (3-column layout), and proper touch feedback
- Improved AppMenu with full-screen mobile layout, larger touch targets, and responsive grid/list views
- Enhanced WindowManager with mobile-specific window sizing (nearly full screen), removed minimize/maximize on mobile, and larger close buttons
- Updated Terminal application with smaller text on mobile, optimized padding, and improved mobile interactions
- Redesigned FileManager with horizontal navigation bar on mobile, 3-column file grid, and touch-optimized navigation
- Updated Settings application with mobile-responsive sidebar (2-column grid layout) and improved scrolling
- Added comprehensive mobile CSS improvements including touch target optimization, smooth scrolling, and input zoom prevention
- Implemented proper mobile touch interactions with active states and improved accessibility

### Enhanced System Integration (January 2024)
- Added real device vitals integration using Browser APIs (Battery, Network Information, Performance)
- Implemented System Monitor application showing real-time device information
- Created Task Manager with simulated process monitoring
- Added Calculator application with full mathematical functionality
- Enhanced top bar with live system indicators (CPU cores, memory usage, battery level, network status)
- Improved responsive design for mobile devices
- Updated dock to display horizontally on mobile with optimized app selection
- Made windows fullscreen on mobile devices for better usability
- Enhanced Activities overlay with responsive grid layout

### Technical Improvements
- Integrated useSystemInfo hook for real device information access
- Added mobile detection and responsive layouts throughout the interface
- Improved window management for touch devices
- Enhanced error handling and LSP diagnostics integration
- Updated component architecture to support additional applications
- Added comprehensive mobile CSS with touch optimizations, proper user selection handling, and webkit-specific improvements

The Ubuntu desktop clone now provides a fully mobile-optimized experience with touch-friendly interactions, responsive layouts across all components, and authentic Linux desktop simulation that works seamlessly on both desktop and smartphone devices.