# DiscoverMake 2.0

DiscoverMake 2.0 is a premium AI-powered template marketplace for Make.com. This project is a standalone Next.js application designed to provide a friction-less experience for discovering and purchasing automation workflows.

## 🚀 Getting Started

1. **Install Dependencies**:
   ```bash
   bun install
   ```

2. **Set up Environment Variables**:
   Copy `.env.local.example` to `.env.local` and fill in the required credentials.

3. **Run Development Server**:
   ```bash
   bun dev
   ```

## 🛠 Features

- **Next.js 15+** App Router architecture.
- **Tailwind CSS** for modern, responsive design.
- **Airtable Integration** for template management.
- **Supabase** for user authentication and database.
- **Stripe** for payment processing.

## 📁 Structure

- `src/app`: Page routes and layouts.
- `src/components`: Reusable UI components.
- `src/lib`: Utility functions and service clients.
- `templates-db`: Local cache of template metadata.

---
*Standalone project separated from Ralph Enterprise.*
