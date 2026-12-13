# Aescend

Next.js App Router, TypeScript and Supabase. Use Node 24 and npm. Run npm ci, then npm run dev. For production run npm run build followed by npm start. The old HTML is archived under prototype and is not served.

## Connect Supabase

1. In a new Supabase project, run supabase/migrations/001_plans.sql in the SQL editor. The dashboard handles writes. Public readers can only read published rows.
2. Optionally run supabase/seed.sql to publish six sample rows. Review the example content before a public launch.
3. Copy .env.example to .env.local. Fill in the project URL and publishable key, then restart Next.js. Never use the service role key here.
4. Set one row to unpublished. Check that it disappears from /meal-plans and that its direct URL returns 404. Restore it after testing.

If both Supabase settings are empty, the site uses lib/sample.ts. A partial configuration fails explicitly. The image number refers to public/images/<number>.jpg. Each meal uses a name, steps and ingredients beginning with a decimal number, space and unit. Meal order is breakfast, lunch, snack and dinner. Grocery totals combine identical unit and ingredient text.

## Launch checklist

Verify photo permissions, portions, ingredient wording, prep times and author information. Add a real domain, sitemap, contact page, privacy disclosures and applicable consent controls before enabling advertising. No analytics or ads run in this version.
Run node scripts/photos.cjs after adding or replacing numbered JPGs, then rebuild. WebP derivatives are required for all photos. Rebuild when switching from sample data to Supabase.
