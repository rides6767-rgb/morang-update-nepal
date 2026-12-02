# Morang Update — Nepali News Portal

A responsive Next.js 15 + Supabase news website prepared for Vercel deployment.

## Included
- Nepali-language responsive homepage and article pages
- News categories, breaking-news banner and Facebook share link
- Admin sign-in, create/edit/delete articles, draft/publish toggle
- Image uploads to Supabase Storage
- Supabase Row Level Security: public visitors can only read published news; only explicitly allow-listed admin accounts can manage content
- Basic SEO metadata and Open Graph defaults

## 1. Create Supabase backend
1. Create a Supabase project at https://supabase.com.
2. Open **SQL Editor**, create a new query, paste all of `supabase/schema.sql`, and run it.
3. In **Storage**, create a bucket named `news-images` and set it to **Public**. (The SQL file includes the storage access policies.)
4. In **Project Settings → API**, copy the Project URL and `anon` / publishable key. Do not use the `service_role` key in this website.
5. In **Authentication → Providers**, ensure Email is enabled. In **Authentication → Users**, add an admin user with an email and password.
6. Copy that user's UUID, then run this SQL (replace the value):
   `insert into public.admin_users (user_id) values ('YOUR-AUTH-USER-UUID');`

Only a user whose UUID is in `admin_users` can manage news. Do not enable public sign-ups unless you specifically need them; create admin users yourself.

## 2. Configure locally
1. Copy `.env.example` to `.env.local`.
2. Set:
   - `NEXT_PUBLIC_SUPABASE_URL` = Supabase Project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = Supabase anon/publishable key
   - `NEXT_PUBLIC_SITE_URL` = your final Vercel URL
3. Install Node.js 20.9+.
4. Run:
   ```bash
   npm install
   npm run dev
   ```
5. Open http://localhost:3000. Admin page: http://localhost:3000/admin

## 3. Deploy to Vercel
1. Upload this project to a new GitHub repository (extract the ZIP first).
2. In Vercel, choose **Add New → Project**, import the repository.
3. Framework should be detected as Next.js.
4. Add the three environment variables from `.env.local` in Vercel → Project → Settings → Environment Variables.
5. Deploy. After deployment, set `NEXT_PUBLIC_SITE_URL` to your actual Vercel domain and redeploy.

## 4. Publish news
1. Open `https://YOUR-DOMAIN/admin`.
2. Sign in with the admin email/password created in Supabase.
3. Add headline, summary, article text, category, location and an optional photo.
4. Keep **प्रकाशित गर्ने** checked to publish immediately, or uncheck it to save as draft.

## Important production notes
- Use strong unique admin passwords and enable MFA in Supabase if available.
- Keep the Supabase `service_role` secret private; it is not required by this project.
- Replace the placeholder contact details in `components/Footer.tsx` with your official newsroom contact.
- Add your logo/favicon and legal/editorial policy pages before public launch.
- This starter does not automatically scrape or verify news. Editors should verify facts, dates, images and sources before publishing.
