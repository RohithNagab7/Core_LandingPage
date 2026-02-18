CORE Admin Dashboard

A responsive admin dashboard UI built with Next.js 14, TypeScript, and Tailwind CSS.
The application demonstrates reusable component architecture, data-driven tables, and responsive SaaS-style layout patterns.

🚀 Tech Stack

Next.js 14 (App Router) — React framework for scalable UI

TypeScript — Type-safe component and data modeling

Tailwind CSS — Utility-first styling

Lucide React — Icon system

React Hooks — State & UI logic (search, pagination, layout)

Next/Image — Optimized images

📱 Application Overview

This dashboard includes:

Collapsible sidebar navigation

Header with search and actions

Employee People grid

Timesheet analytics cards

Custom data table with pagination

Fully responsive layout (desktop → mobile)

The UI follows modern SaaS dashboard patterns used in tools like Notion, Linear, and Jira.

🧩 Key Features Implemented
🔎 Search

Reusable useSearch hook

Instant filtering on employee name

Pagination resets on search

Works across People and Timesheet views

📄 Pagination

Reusable usePagination hook

Dynamic rows-per-page

Accurate index range display

Prevents overflow pages

Integrated with filtered results

📊 Custom Table

Semantic HTML table (thead, tbody, th, td)

Sticky header

Scrollable body

Responsive behavior:

Desktop → full table

Tablet → horizontal scroll

Mobile → stacked cards

Column-driven configuration

Avatar + employee cell rendering

📂 Sidebar Navigation

Collapsible desktop sidebar

Mobile overlay drawer

Smooth slide animation

Active route highlighting

Nested navigation tree

Backdrop click to close (mobile)

🎨 Responsive Layout

Flex-based height system

Sticky header & scroll regions

Adaptive spacing & typography

Mobile-first breakpoints

SaaS dashboard layout structure


Open:
http://localhost:3000

✅ Status

✔ Responsive layout complete
✔ Sidebar navigation complete
✔ Search & pagination integrated
✔ Timesheet & People views implemented

📌 Notes

This project focuses on UI architecture and component reusability rather than backend integration.
Data is currently mocked and structured to mirror real SaaS dashboards.
