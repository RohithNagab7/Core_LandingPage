# CORE - Employee Management Dashboard

A modern, type-safe employee management system built with Next.js 14, featuring real-time search, pagination, and responsive navigation.

##  Overview

Full-stack employee management dashboard with focus on performance, type safety, and user experience. Implements server-side rendering, custom hooks for business logic, and a component-driven architecture.

##  Tech Stack

### Core Framework
- **Next.js 14** (App Router)
  - Server-side rendering for better SEO and initial load performance
  - File-based routing for intuitive project structure
  - Built-in optimization (Image, Font, Script)
  - API routes capability for future backend integration
  - React Server Components for reduced client-side JavaScript

### Language & Styling
- **TypeScript** - Type safety and better developer experience
- **Tailwind CSS** - Utility-first CSS for rapid UI development
- **Lucide React** - Lightweight, customizable icon library

### State & Navigation
- **React Hooks** - Modern state management (useState, useMemo, custom hooks)
- **Next.js Navigation** - Client-side routing with useRouter/usePathname

##  Project Structure
```
src/
├── app/                          # Next.js app router pages
│   ├── layout.tsx               # Root layout
│   ├── people/                  # Employee directory
│   └── teammanagement/          # Team management features
│       └── timesheet/           # Timesheet tracking
├── components/
│   ├── layout/                  # Layout components (Sidebar, Header)
│   ├── pageheaders/             # Page-specific headers
│   ├── pagination/              # Pagination controls
│   └── tables/                  # Reusable table components
├── hooks/
│   ├── useSearch.ts            # Generic search functionality
│   └── usePagination.ts        # Pagination logic
├── global/
│   ├── GlobalUtils.ts          # TypeScript interfaces/types
│   ├── NavData.ts              # Navigation configuration
│   └── Peopledata.ts           # Mock data
└── assets/                      # Static assets
```

##  Key Features

### 1. Responsive Navigation System
- Collapsible sidebar with nested navigation
- Tree-line visual hierarchy for parent-child relationships
- Mobile overlay mode with backdrop
- Smart active state detection (prevents parent highlight when child is active)
- Auto-navigation to first child on parent click

### 2. Custom Hooks Architecture

**useSearch Hook**
- Generic TypeScript implementation for reusability
- Memoized filtering for performance optimization
- Multi-field search support
- Case-insensitive matching

**usePagination Hook**
- Encapsulates pagination logic
- Dynamic rows-per-page configuration
- Automatic total pages calculation
- State management for current page and items

### 3. Reusable Component Library

**PageHeader**
- Conditional rendering based on page context
- Integrated search with controlled input pattern
- View mode toggles (Grid/Panel/Network)

**CustomTable**
- Dynamic column configuration
- Sticky header for better UX
- Icon support per column
- Avatar rendering for employee data

**SearchBar**
- Dumb component pattern (UI only)
- Parent-controlled state
- Responsive design

### 4. Smart Empty States
- Differentiated messaging for "no data" vs "no search results"
- Conditional rendering based on search query
- User-friendly feedback

##  Design Patterns Implemented

### Component Composition
Breaking complex UI into smaller, reusable pieces rather than monolithic components.

### Custom Hooks Pattern
Separating business logic from presentation layer for better testability and reusability.

### Controlled Components
Parent components manage state, child components render UI based on props.

### Responsive-First Design
Mobile-first approach with progressive enhancement for larger screens.

## Setup & Installation
```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

**Development Server**: http://localhost:3000

##  Key Dependencies
```json
{
  "next": "14.x",
  "react": "18.x",
  "typescript": "5.x",
  "tailwindcss": "3.x",
  "lucide-react": "latest"
}
```

##  Why Next.js?

1. **Performance**: Automatic code splitting and optimized bundling
2. **SEO**: Server-side rendering out of the box
3. **Developer Experience**: Hot reloading, TypeScript support, intuitive routing
4. **Scalability**: Easy to add API routes, serverless functions
5. **Production Ready**: Built-in optimizations for images, fonts, and scripts
6. **Modern React**: Supports latest React features (Server Components, Suspense)

##  Architecture Highlights

### Type Safety
Full TypeScript implementation with strict type checking for all components, hooks, and data structures.

### State Management
Hook-based state management without external libraries - keeps bundle size small and leverages React's built-in capabilities.

### Performance Optimization
- Memoization with useMemo for expensive calculations
- Conditional rendering to minimize DOM updates

### Mobile-First Responsive Design
- Breakpoint-based layout adjustments
- Touch-friendly UI elements
- Overlay navigation for small screens
- Horizontal scroll patterns for cards on mobile

---

**Built with Next.js 14, TypeScript, and Tailwind CSS**
