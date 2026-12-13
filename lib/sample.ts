const dishes = [
 ['Berry yogurt crunch','Layer the yogurt and fruit, adding granola just before eating.', '1 cup Greek yogurt','1 cup berries','0.5 cup granola'],
 ['Banana overnight oats','Mix oats, milk and yogurt. Chill overnight. Top with sliced banana.', '0.5 cup oats','0.5 cup milk','0.5 cup Greek yogurt','1 whole banana'],
 ['Avocado toast','Mash avocado onto toast and top with sliced eggs.', '2 slices whole grain bread','0.5 whole avocado','2 whole hard-boiled eggs'],
 ['Lemon salmon rice bowl','Warm the rice and broccoli. Flake the salmon on top and finish with lemon and oil.', '5 oz cooked salmon','1 cup cooked brown rice','1 cup steamed broccoli','1 tbsp lemon juice','1 tbsp olive oil'],
 ['Rainbow chickpea bowl','Drain chickpeas and toss with quinoa and chopped vegetables. Whisk oil and lemon together and drizzle on top.', '1 cup canned chickpeas','1 cup cooked quinoa','0.5 whole avocado','1 cup cherry tomatoes','1 cup shredded cabbage','1 tbsp lemon juice','1 tbsp olive oil'],
 ['Pesto pasta salad','Toss warm pasta and beans with pesto. Fold in halved tomatoes and spinach.', '2 cups cooked bow ties','0.75 cup canned white beans','2 tbsp pesto','1 cup cherry tomatoes','1 cup baby spinach'],
 ['Chicken harvest bowl','Layer rice, sliced chicken, corn and greens. Finish with salsa and sliced egg.', '5 oz cooked chicken','1 cup cooked brown rice','0.5 cup corn','1 cup baby spinach','2 tbsp salsa','1 whole hard-boiled eggs'],
 ['Chicken hummus wrap','Spread hummus over the tortilla, top with shredded chicken and greens, then roll. Serve with an apple.', '1 whole large tortilla','0.25 cup hummus','4 oz cooked chicken','1 cup baby spinach','1 whole apple'],
 ['Black bean burrito bowl','Heat the drained beans with salsa. Spoon over warm rice and top with avocado and cheese.', '1 cup canned black beans','1 cup cooked brown rice','0.5 cup salsa','0.5 whole avocado','0.25 cup cheddar'],
 ['Banana shake','Blend until creamy, adding ice if you like.', '1 cup milk','1 whole banana','0.5 cup Greek yogurt','1 tbsp peanut butter'],
 ['Apple and almonds','Slice the apple and pack with the nuts.', '1 whole apple','0.25 cup almonds'],
 ['Peanut butter bagel','Toast the bagel and spread with peanut butter. Add sliced banana.', '1 whole bagel','2 tbsp peanut butter','1 whole banana'],
 ['Sesame tofu stir-fry','Stir-fry the vegetables in oil following package directions. Add cubed tofu, soy sauce and rice and heat through.', '6 oz baked tofu','2 cups frozen stir-fry vegetables','1 cup cooked brown rice','1 tbsp sesame oil','1 tbsp soy sauce']
]
function day(slug:string,title:string,image:number,tag:string,minutes:number,summary:string,ids:number[]){
 return {slug,title,image,tag,minutes,summary,meals:ids.map(i=>{
 const [name,steps,...ingredients]=dishes[i]
 return {name,steps,ingredients}
 })}
}
export const sample=[
 day('salmon-rice','Salmon & Rice Training Day',7,'Evening gym',30,'Pack lunch in the morning and keep a bagel handy for the trip to the gym. Dinner comes together in one bowl.',[0,7,11,3]),
 day('rainbow-chickpea','Rainbow Chickpea Prep Day',0,'Plant-forward',25,'Make the dressing in a jar and pack it separately so the cabbage keeps its crunch. Save dinner for a quick skillet stir-fry.',[2,4,9,12]),
 day('pesto-pasta','Pesto Pasta Lift Day',5,'Morning gym',20,'A ready-to-grab breakfast and a pasta lunch that travels well. Prep the oats the night before.',[1,5,10,6]),
 day('chicken-bowl','Chicken Power Bowl Day',4,'Evening gym',25,'Split your rice between two bowls. Set aside one for a black bean dinner after training.',[0,6,9,8]),
 day('berry-breakfast','Berry Breakfast Gym Day',3,'Morning gym',15,'Start with a crunchy yogurt bowl and keep the stove off all day with a grain salad and a wrap.',[0,4,10,7]),
 day('beans-tofu','Black Bean & Tofu Day',8,'Plant-forward',25,'Split an avocado between toast and lunch, then turn leftover rice into a sesame tofu dinner.',[2,8,11,12])
]
export type Plan=typeof sample[number]
