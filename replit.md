# TypeLab - Typing Lessons Module

## Overview

TypeLab is a comprehensive typing lessons module designed as part of the FunHub learning platform. It provides an interactive typing education experience with progressive lessons, real-time metrics, visual keyboard guidance, and local data persistence. The application focuses on teaching typing skills through structured lessons ranging from beginner to pro level, including code snippets for advanced users.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript, using Vite as the build tool and development server.

**UI Framework**: Shadcn/ui components built on Radix UI primitives with Tailwind CSS for styling. The design system follows a "new-york" style with consistent theming support for both light and dark modes.

**Routing**: Wouter for client-side routing, providing a lightweight alternative to React Router.

**State Management**: 
- React hooks for local component state
- TanStack Query for server state and caching (though primarily used for consistency as this is a client-only app)
- Custom hooks for typing session management and local storage persistence

**Animation**: Framer Motion for smooth animations and transitions throughout the user interface.

**Font System**: Multiple font families including Inter for UI text, JetBrains Mono for code snippets, and custom font loading optimizations.

### Data Storage Strategy

**Local-First Architecture**: All user data is stored locally using browser storage mechanisms, eliminating the need for user authentication or server-side data persistence.

**Storage Implementation**:
- LocalStorage for user profiles, lesson progress, settings, and leaderboards
- Custom TypeLabStorage class provides a unified interface for data operations
- Data structures include user profiles with best WPM by level, lesson progress tracking, and local leaderboards

### Core Business Logic

**Typing Engine**: Custom TypingEngine class handles real-time typing validation, character state tracking, and session management.

**Metrics Calculation**: TypingCalculator provides real-time WPM, accuracy, CPM calculations with support for both net and gross WPM measurements.

**Lesson Management**: Structured lesson data with progressive difficulty levels (Beginner → Intermediate → Advanced → Pro) and categorization by content type (letters, words, sentences, code).

**Virtual Keyboard**: Interactive keyboard component with finger positioning hints, color-coded finger mapping, and real-time key highlighting.

### Backend Architecture

**Express Server**: Minimal Express.js server primarily serves static files and provides development tooling.

**Development Setup**: Integrated Vite development server with hot module replacement and error overlay for development efficiency.

**Database Schema**: Drizzle ORM configuration with PostgreSQL schema definitions, though the current implementation relies entirely on client-side storage.

**API Routes**: Placeholder API structure exists but is not utilized in the current client-only implementation.

### Design Patterns

**Component Composition**: Heavy use of compound components and render props patterns, particularly visible in the UI component library.

**Custom Hooks Pattern**: Extensive use of custom hooks for business logic abstraction (useTypingSession, useLocalStorage).

**Provider Pattern**: Theme management and context providers for shared state across components.

**Configuration-Driven**: Lesson data, keyboard layouts, and UI configurations are defined as data structures rather than hardcoded logic.

## External Dependencies

### UI and Styling
- **Radix UI**: Complete primitive component library for accessible UI components
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Class Variance Authority**: Type-safe variant API for component styling
- **Lucide React**: Icon library providing consistent iconography

### Data Management
- **TanStack Query**: Server state management and caching (used for consistency despite client-only nature)
- **Drizzle ORM**: Type-safe ORM with PostgreSQL support (configured but not actively used)
- **Drizzle Zod**: Integration between Drizzle and Zod for schema validation

### Development Tools
- **TypeScript**: Static type checking and enhanced developer experience
- **Vite**: Fast build tool and development server
- **ESBuild**: Fast JavaScript bundler for production builds
- **Framer Motion**: Animation library for smooth user interactions

### Database
- **Neon Database**: Serverless PostgreSQL database (configured via @neondatabase/serverless)
- **PostgreSQL**: Relational database system (though currently unused due to local-first approach)

### Runtime Environment
- **Node.js**: JavaScript runtime for server-side operations
- **Express.js**: Web application framework for API endpoints
- **TSX**: TypeScript execution environment for development

### Fonts and Assets
- **Google Fonts**: Inter, JetBrains Mono, and other typefaces loaded via CDN
- **Custom Font Loading**: Optimized font loading with preconnect hints for performance