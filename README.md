# PRASH DIGITAL SOLUTIONS

A responsive Next.js website for a digital marketing, AI services, and dropservicing agency.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a Supabase project and add the following environment variables in `.env.local`:
   ```bash
   NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

## Notes

- The contact form sends submissions to Supabase using the `contact_messages` table.
- Add the table with columns: `id`, `name`, `email`, `company`, `message`, `created_at`.
