# Aescend build plan

## Product decision

Serve US adults who lift and need a practical answer to “What can I shop for and cook around my training schedule?” Keep one collection of gym meal plans. Morning, evening, plant-forward and budget are filters. Start with one-day plans. Use reader feedback and search queries to decide whether to add weekly plans.

The first visit should let someone choose a day, check prep time and print one combined grocery list without signing in. Keep the current forest green and cream palette, spacious typography and food photography. Put the meal plan ahead of any ads or long introduction.

## Milestone 1 — Prove one complete plan

- Keep index.html as the visual reference. Set up Node and npm, Next.js App Router, TypeScript, plain CSS and a lockfile. Move photos to public/images and record source and usage rights before publishing.
- Build /, /meal-plans and /meal-plans/[slug]. Use the home page for one featured day and a selection of plans. Give the collection search and filters with shareable URL parameters. Use a real page per plan in place of the current hash dialog.
- Start with Salmon & Rice Training Day. Show servings, active time, advance prep, four meals, measured ingredients, instructions, substitutions, shopping list, author and last review date. Explain where ready-cooked ingredients save time. Print without navigation or ads.
- Test on a phone and desktop. A direct URL must work after refresh with the full plan in the HTML. Check keyboard navigation, image crops, contrast and print preview.

## Milestone 2 — Connect Supabase

- Use one hosted Postgres project and the Supabase dashboard for editing. Keep schema migrations and a sample seed in the repo. Configure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in local and hosting environments. Commit only a blank .env.example.
- Start with one plans table. Use id (UUID primary key), slug (unique), title, summary, image_path, image_alt, tags (text array), prep_minutes, servings, meals (JSONB array), author, reviewed_at, status (draft or published), published_at and updated_at. Each meal has a slot, title, ingredient rows, steps and swaps. Each ingredient has a canonical name, numeric quantity, unit and preparation note. Sum only compatible units for the shopping list. Validate the shape before rendering.
- Enable row level security. Allow public SELECT only for published rows with published_at at or before now(). No public writes. Test draft access using the public key directly as well as through Next.js. No privileged key needed in the app.
- Read plans in server components. Return 404 for missing or unpublished slugs and a retry view for database failures. Keep search controls, printing, bookmarks and grocery checkmarks in the browser. Use stable plan slugs.
- Acceptance test: edit a title in Supabase and verify the live preview changes. Unpublish it and verify removal from the collection, sitemap and direct URL. Restore it and test bookmarks after reload.

## Milestone 3 — Editorial launch

- Expand the six existing drafts. Individually check portions, grocery totals, prep times, image accuracy and substitutions. Avoid guaranteed fitness outcomes. Omit macro numbers unless calculated from documented ingredients and reviewed. Publish only truthful author and testing information.
- Give each plan a distinct reason to exist. Suggested next articles include a no-microwave work lunch for evening lifters, a dorm kitchen training day and a budget supermarket plan with dated, location-specific prices. Treat topics as hypotheses until search data arrives.
- Add /prep-guide, /about, /contact and /privacy. Include editorial standards, corrections contact and actual data practices. Add descriptive page titles, canonical links, article metadata, related plans, sitemap and robots rules. Index only substantive pages. Keep saved items and filter variants out of the sitemap.
- Deploy a preview, run a production build and check links, missing images, small screens and loading performance. Publish to a chosen domain after review. Verify Search Console and submit the sitemap. Track search clicks by US query and page. Measure saves and prints only with suitable analytics disclosures and consent.

## Future milestone — Adsterra evaluation

Keep the website ad-free during development. Finish content review, verify source permissions, connect the database, test mobile usability and publish privacy and contact information first. Measure baseline performance and reader engagement before considering any ad scripts.

Evaluate Adsterra later. Review its current placement options, privacy implications, consent requirements and advertiser controls before making a decision. Keep ads away from shopping controls and print views. Avoid disruptive formats. Compare performance and revenue against operating costs before expanding.
