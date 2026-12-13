-- Optional draft. Review the example and set the author before publishing.
insert into public.posts(slug,title,summary,body,author,image,plan_id)
values ('pack-a-gym-day-lunch','How to pack a gym-day lunch',
'Keep the crunch in a grain bowl and make room for an afternoon snack.',
'Start with a wide container. Spoon the grains into one half and the chickpeas into the other. Add shredded cabbage on top so it stays away from the moisture at the bottom.

Put lemon juice and olive oil in a small screw-top jar. Shake it just before lunch and drizzle it over the bowl. Pack avocado separately if you prefer to slice it at lunchtime.

Keep the snack in its own container so you can take it with you when you leave work. An apple and a small bag of almonds fit easily into a gym bag.',
'Example author',0,(select id from public.plans where slug = 'rainbow-chickpea'))
on conflict (slug) do nothing;
