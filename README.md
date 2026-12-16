# Ronik Ghale | AI Engineer

A Next.js App Router portfolio. Personal content, skills, project entries, achievement media and social links live in `src/data/portfolio.ts`. The existing `index.html` and original photograph are preserved. The hero uses the transparent cutout already embedded in the original page.

## Run locally

1. Install Node.js 20.9 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` if you want to configure optional features.
4. Run `npm run dev` and open http://localhost:3000.
5. Run `npm run lint` and `npm run build` to check the site.

The guestbook stays disabled until Supabase is configured. Projects and social links stay hidden until added to `src/data/portfolio.ts`. Place project and achievement images in `public/projects` and `public/achievements`, and reference them with paths such as `/projects/example.jpg`. Set `NEXT_PUBLIC_SITE_URL` to your final URL to enable the sitemap.

## Visitor comments

1. Create a Supabase project and run `supabase/schema.sql` in its SQL editor.
2. Add `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` to `.env.local`. Find these in the Supabase project settings. Keep the service role key secret and never expose it with a `NEXT_PUBLIC_` prefix.
3. Restart the server. Visitors can submit messages, which are stored as unapproved. In the Supabase table editor, review messages and set `approved` to true to display them.
4. The table has row-level security enabled with no public policies; database access runs only in the server route. The route validates input, uses a honeypot and provides a basic per-instance rate limit. For production traffic, add a shared persistent rate limiter or CAPTCHA at the edge: the in-memory limiter is not shared across serverless instances and is not sufficient against determined spam.

## Deploy to Vercel when ready

1. Push the project to a Git repository.
2. In Vercel, choose **Add New → Project**, import the repository and select the Next.js framework preset.
3. Set `NEXT_PUBLIC_SITE_URL` to the intended production URL. If enabling comments, add `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` as server environment variables in Vercel.
4. Select **Deploy**. Once deployed, verify navigation, theme, mobile layout and the moderated guestbook.

No deployment is performed by this project automatically.

## Featured projects

Edit `src/data/projects.ts` to add verified project information, technologies, screenshots, results, and repository links. Set `sourceAvailable` to `true` when a repository has source code ready to share. The two interactive panels are illustrative demonstrations and do not run the projects' models. Additional project details and links are configured in `src/data/projects.ts`; their previews use illustrative sample data.
