# Football Game Application

## Overview

This is a 3D football (soccer) game built with React Three Fiber and Express.js. The application features a full-stack architecture with a React frontend using Three.js for 3D graphics, a Node.js/Express backend, and PostgreSQL database integration via Drizzle ORM. The game includes realistic physics, AI players, sound effects, and interactive gameplay controls.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **3D Graphics**: React Three Fiber (@react-three/fiber) with Three.js for WebGL rendering
- **UI Components**: Radix UI primitives with custom shadcn/ui components
- **Styling**: Tailwind CSS with CSS custom properties for theming
- **State Management**: Zustand with subscribeWithSelector middleware for game state
- **Build Tool**: Vite with custom configuration for development and production builds

### Game Engine Components
- **Physics System**: Custom physics implementation handling ball movement, gravity, friction, and collisions
- **AI System**: Intelligent player behavior with formation-based positioning and ball-chasing logic
- **Audio System**: Web Audio API integration with sound effects for game events
- **Camera System**: Dynamic camera following player and ball positions with smooth interpolation
- **Input System**: Keyboard controls using React Three Drei's KeyboardControls

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Module System**: ES modules with top-level await support
- **Development**: Hot module replacement via Vite integration
- **API Structure**: RESTful endpoints with /api prefix
- **Error Handling**: Centralized error middleware with proper HTTP status codes
- **Storage Interface**: Abstract storage layer with in-memory implementation (MemStorage)

### Data Storage
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Database**: PostgreSQL via Neon Database (@neondatabase/serverless)
- **Schema**: User management with username/password authentication
- **Migrations**: Drizzle Kit for schema migrations and database management
- **Connection**: Environment-based DATABASE_URL configuration

### Development Workflow
- **TypeScript**: Strict configuration with path mapping for clean imports
- **Build Process**: Vite for frontend bundling, esbuild for backend compilation
- **Asset Handling**: Support for 3D models (.gltf, .glb), textures, and audio files
- **Error Overlay**: Runtime error modal for development debugging

## External Dependencies

### Core Technologies
- **React Three Fiber**: 3D scene management and WebGL rendering
- **Three.js Ecosystem**: @react-three/drei for utilities, @react-three/postprocessing for effects
- **Drizzle ORM**: Type-safe database operations with PostgreSQL support
- **Express.js**: Web server framework with middleware support

### UI and Styling
- **Radix UI**: Accessible primitive components for dialogs, buttons, forms
- **Tailwind CSS**: Utility-first CSS framework with custom design system
- **class-variance-authority**: Type-safe variant styling for components
- **Lucide React**: Icon library for UI elements

### Development Tools
- **Vite**: Build tool with HMR and asset optimization
- **TypeScript**: Static typing with strict configuration
- **esbuild**: Fast JavaScript bundler for production builds
- **Drizzle Kit**: Database schema management and migrations

### Database and Hosting
- **Neon Database**: Serverless PostgreSQL hosting platform
- **Environment Variables**: DATABASE_URL for database connection configuration

### Game-Specific Dependencies
- **TanStack Query**: Data fetching and caching for API calls
- **Zustand**: Lightweight state management with middleware support
- **Fontsource**: Self-hosted font integration (Inter font family)

The architecture follows a clear separation of concerns with the frontend handling all game logic and rendering while the backend provides data persistence and user management. The use of modern React patterns with hooks and functional components, combined with TypeScript, ensures type safety throughout the application.