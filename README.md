# 🎵 Sonic Admin Panel

A premium, high-performance administration dashboard for the Sonic application ecosystem. Built with the latest Next.js features and a focus on speed, type-safety, and elegant UI/UX.

## 🚀 Tech Stack

- **Framework**: [Next.js 15+](https://nextjs.org/) (App Router)
- **API**: [tRPC](https://trpc.io/) (End-to-end type safety)
- **Database**: [PostgreSQL](https://www.postgresql.org/) (via [Neon](https://neon.tech/))
- **ORM**: [Drizzle ORM](https://orm.drizzle.team/)
- **UI Components**: [Shadcn UI](https://ui.shadcn.com/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **State Management**: [TanStack Query v5](https://tanstack.com/query/latest)

## ✨ Features

- **App Configuration**: Remote management of application settings (Maintenance mode, Native versions, OTA updates).
- **Song Management**: 
    - Full-featured data table with server-side pagination.
    - Advanced filtering (by artist, date, duration).
    - Instant search across track names.
    - Full-screen cover artwork preview with glassmorphism effects.
- **Modern Navigation**: Responsive sidebar/header with active route highlighting and mobile-optimized hamburger menu.
- **Performance**: Server-side rendering (SSR) for initial data with client-side hydration for instant interactions.
- **Authentication**: Modular role-based admin authentication system.

## 🛠️ Development

### Prerequisites

- Node.js 18+ 
- Neon Database URL
- R2 Storage Credentials (for song assets)

### Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/ishan-codes-code/sonic-admin-panel.git
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Environment Variables**:
   Create a `.env` file in the root directory:
   ```env
   DATABASE_URL=your_neon_db_url
   # Add other required variables
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

## 🏗️ Project Structure

- `src/app`: Next.js App Router (Pages and Layouts)
- `src/modules`: Feature-based modular architecture
- `src/components/ui`: Reusable shadcn UI components
- `src/db`: Database schema and connection setup
- `src/trpc`: tRPC router and client configuration

---

Built with ❤️ by the Sonic Team.
