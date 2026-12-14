# Aescend

Next.js App Router, TypeScript and Supabase. Use Node 24 and npm. Run npm ci, then npm run dev. For production run npm run build followed by npm start. The old HTML is archived under prototype and is not served.

## Connect Supabase

1. In a new Supabase project, run supabase/migrations/001_plans.sql followed by supabase/migrations/002_editorial.sql in the SQL editor. Skip 001 if it was previously applied. Public readers can only read published rows.
2. Optionally run supabase/seed.sql to publish six sample rows. Review the example content before a public launch.
3. Copy .env.example to .env.local. Fill in the project URL and publishable key, then rebuild and restart Next.js. Never use the service role key here.
4. Set one row to unpublished. Check that it disappears from /meal-plans and that its direct URL returns 404. Restore it after testing.

If both Supabase settings are empty, the site uses lib/sample.ts. A partial configuration fails explicitly. The image number refers to public/images/<number>.jpg. Each meal uses a name, steps and ingredients beginning with a decimal number, space and unit. Meal order is breakfast, lunch, snack and dinner. Grocery totals combine identical unit and ingredient text.

## Launch checklist

Verify photo permissions, portions, ingredient wording, prep times and author information. Add a real domain, sitemap, contact page, privacy disclosures and applicable consent controls before enabling advertising. No analytics or ads run in this version.
Run node scripts/photos.cjs after adding or replacing numbered JPGs, then rebuild. WebP derivatives are required for all photos. Rebuild when switching from sample data to Supabase.


## Editorial workflow

Use /admin for editorial work after applying migration 003. Only allowlisted Supabase Auth accounts can write through the Data API. The project owner can also use the Supabase Table Editor. Do not put database passwords or secret keys in the website.

- Plans require four meal objects in order. See supabase/seed.sql for working examples. Use image IDs 0, 3, 4, 5, 7 or 8 for existing photos.
- For an example unpublished article, run supabase/example-post.sql after the seed. Edit its author, title, summary, slug, image and body in posts. Separate paragraphs with a blank line. Start a standalone heading with ## and a space. HTML is rendered as text. Optionally link plan_id to an existing meal plan.
- Leave published off while editing. Enable it to publish immediately or specify a future published_at with a time zone before enabling. Turn published off to remove an article from new public requests. Already downloaded copies are not recalled.
- Check /blog, /blog/<slug>, /api/posts and /api/plans. With no Supabase settings, the post list is empty and the built-in prep guide remains visible. The API lists return the configured Supabase response limit at most. Add pagination before expanding beyond that limit.
- Run npm run test:db for isolated PostgreSQL tests. This does not touch a hosted project. Verify the live project separately with a published article and a draft before launching.

## Search and sharing

Leave SITE_URL blank in previews. Preview pages request no indexing and omit domain-dependent tags. For production set SITE_URL to the public HTTPS origin without a path in both the build and runtime environments, then rebuild and restart. This enables canonical links, absolute social image URLs, breadcrumb markup and public sitemap entries. Keep private previews behind access controls if needed. A noindex directive does not restrict access.

Run node scripts/seo-test.mjs with Node 24 against a running sample preview on port 3000. The script tests production URL generation in memory without publishing anything. After deployment check /robots.txt and /sitemap.xml on the public domain. Verify a published article and submit the sitemap in Search Console.

## Enable /admin

1. After 001 and 002, run supabase/migrations/003_editors.sql once in the Supabase SQL Editor.
2. In Authentication > Users, create an email/password account for the editor. Use an email you control and ensure it is confirmed. Copy the user UUID.
3. In Table Editor > editors, insert a row with that UUID in user_id. Only the project owner should manage editor membership. Removing that row revokes database write and draft access on subsequent requests.
4. Visit /admin and sign in. The session uses session storage for the current tab. Start with a draft and confirm it is absent on public pages. Only publish reviewed content. The dashboard supports existing cover images and loads up to the project API row limit per table.
5. To run the isolated permission tests, use npm run test:db. The tests emulate authenticated identities without using your production credentials or changing hosted data.

## Digital products

Apply supabase/migrations/004_products.sql once after migration 003 in the Supabase SQL editor. Open /admin/products → New product. Save as a draft while preparing the listing.

Host the paid file on Gumroad. Paste the HTTPS product link (https://yourstore.gumroad.com/l/guide), enter the price including currency and choose a cover photo or paste a public HTTPS image URL. Use only public sample images for previews. Prices are maintained manually. Set homepage placement and select related articles or plans, then publish. Recheck recommendations if you change a related page's slug.

Verify /shop and the product page, then test the cover and Buy now button, and confirm the destination and price. Both use /buy/[slug] to redirect to the current published Gumroad listing. The destination is visible once the browser follows the redirect. Moving a listing to drafts hides it on Aescend only. Manage orders and product availability separately on Gumroad.

In development (npm run dev), an empty shop shows six read-only demo products with checkout disabled. Publishing a real listing hides the samples. Production builds omit the sample listings.

The shared admin navigation switches between /admin, /admin/posts and /admin/products. Filters and in-progress edits persist across these sections until reload or sign-out. When migration 004 is missing, the development server offers a browser-only practice catalog after editor sign-in. Practice changes never sync to Supabase or the storefront. Refresh after migration to switch to the live catalog.
