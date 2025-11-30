# Memory Lane

A beautiful, immersive web application for creating and sharing collections of memories with friends and family.

## Product Overview

Memory Lane is a simple yet elegant application that allows users to create **memory lanes** curated collections of life's precious moments organized chronologically. Each memory contains a title, description, timestamp, and photos.

### Design Philosophy

Since Memory Lane is fundamentally a simple CRUD application, the design philosophy focuses on **putting memories first**. The goal was to create an immersive experience where the UI fades into the background, letting the content " your memories " take center stage.

**Key design decisions:**

- **Fullscreen immersive view** — The home page features a fullscreen photo experience, allowing users to scroll through their memory lanes one at a time, creating an emotional connection with each collection
- **Grid view for exploration** — Switch to a grid layout to quickly browse and filter memory lanes by date, perfect for when you have many collections to navigate
- **Minimal UI footprint** — Navigation elements are subtle and unobtrusive, appearing only when needed
- **Smooth animations** — Carefully crafted transitions using Motion (Framer Motion) enchant the browsing experience without being distracting
- **Premium aesthetic** — Clean typography with Playfair Display for headings, thoughtful spacing, and elegant light/dark mode support

The result is an application that feels less like a database viewer and more like flipping through a beautifully designed photo album.

## Technical Overview

### Tech Stack

| Layer              | Technology              | Rationale                                                            |
| ------------------ | ----------------------- | -------------------------------------------------------------------- |
| **Framework**      | Next.js 15 (App Router) | React Server Components, excellent DX, seamless Vercel deployment    |
| **UI Components**  | HeroUI v3               | Built on React Aria for excellent accessibility, familiar API        |
| **Styling**        | Tailwind CSS            | Utility-first, rapid iteration, great with component libraries       |
| **Animations**     | Motion (Framer Motion)  | Declarative animations, gesture support, smooth transitions          |
| **Database**       | PostgreSQL (Supabase)   | ACID compliance, relational integrity, excellent for structured data |
| **Auth & Storage** | Supabase                | All-in-one platform: Auth, DB, and S3-compatible storage             |
| **Data Fetching**  | TanStack Query          | Caching, optimistic updates, amazing DX with built-in methods        |

### Why These Choices?

**HeroUI + React Aria**
I chose HeroUI because of familiarity and because it provides beautiful components built on top of React Aria. This gives us accessible components out of the box, proper ARIA attributes, keyboard navigation, and screen reader support without sacrificing design flexibility.

**PostgreSQL + Supabase**
PostgreSQL was the natural choice for a data model with clear relationships (users → memory lanes → memories). Its ACID compliance ensures data integrity, and features like Row Level Security (RLS) allow fine-grained access control at the database level.

Supabase bundles everything in one place:

- **Authentication** — Email/password auth with session management
- **Database** — Hosted PostgreSQL with instant APIs
- **Storage** — S3-compatible buckets for image uploads

This combination enables super fast iteration, perfect for small to medium startups. The Supabase client integrates beautifully with Next.js, and the real-time capabilities are there when needed.

**TanStack Query**
For data fetching, TanStack Query provides an amazing developer experience:

- Automatic caching and background refetching
- Built-in loading/error states
- Optimistic updates for instant UI feedback
- Query invalidation for data consistency
- No boilerplate compared to raw `useEffect` + `fetch`

### Architecture

```
app/
├── (app)/                    # Authenticated routes (dynamic rendering)
│   ├── home/                 # Home page with fullscreen/grid views
│   │   ├── components/       # Home-specific components
│   │   └── hooks/            # Home-specific hooks
│   └── lane/[id]/            # Memory lane detail page
│       └── components/       # Lane-specific components
├── components/               # Shared components (Navbar, Loader, etc.)
├── context/                  # React contexts (Auth, Theme)
└── page.tsx                  # Login page

lib/
├── supabase/                 # Supabase client, types, storage utils
└── query/                    # TanStack Query provider and hooks
```

**Key architectural decisions:**

1. **Route Groups** — The `(app)` route group separates authenticated pages and applies `force-dynamic` rendering since they need runtime data from Supabase

2. **Colocation** — Components and hooks are colocated with their features when feature-specific, or placed in shared folders when reused

3. **Context Providers** — Auth and Theme contexts wrap the app, providing global state without prop drilling

4. **Query Hooks** — All Supabase operations are wrapped in TanStack Query hooks (`useLanes`, `useMemories`, `useCreateMemory`, etc.) for consistent data fetching patterns
