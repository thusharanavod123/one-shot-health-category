import type {Product} from './product'

const samples=[
 ['30-Day Meal Plan','Meal plan','9.99',4,'chicken-bowl','A month of breakfasts, lunches, snacks and dinners organized around training days.','Four weekly shopping lists, two bonus days and a Sunday prep checklist.'],
 ['Morning Fuel','Recipe book','12.99',3,'berry-breakfast','20 quick breakfasts for early workouts, from overnight oats to berry bowls.','Each recipe includes a shopping list, prep time and make-ahead notes.'],
 ['Weekly Prep Planner','Printable','4.99',0,'rainbow-chickpea','Map out meals, check your pantry and build a grocery list on three reusable sheets.','Print a fresh set each week in A4 or US Letter size.'],
 ['Lunch on the Go','Recipe book','7.99',5,'pesto-pasta','15 packable lunches for busy weekdays, with dressings and toppings to mix in later.','Includes pasta salads, wraps and grain bowls plus a packing checklist.'],
 ['Plant-Based Week','Meal plan','6.99',8,'beans-tofu','Seven days of plant-based meals built around beans, tofu and seasonal vegetables.','Includes a grocery list grouped by aisle and two batch cooking sessions.'],
 ['Dinner After Training','Recipe book','8.99',7,'salmon-rice','12 simple dinners for evenings when you get home late from the gym.','Includes one-pan recipes, rice bowls and ingredient swaps for each dinner.']
] as const

export const demos:Product[]=samples.map(([title,category,price,image,plan,summary,description],i)=>({
 demo:true,title,category,price:'$'+price,image,summary,description,
 slug:'demo-'+title.toLowerCase().replaceAll(' ','-'),featured:i<3,
 related:['/meal-plans/'+plan],gumroad_url:'',cover:'',previews:[]
}))
