'use server';
/**
 * @fileOverview Generates recipe suggestions based on a list of ingredients.
 *
 * - generateRecipesFromIngredients - A function that generates recipe suggestions.
 * - GenerateRecipesFromIngredientsInput - The input type for the generateRecipesFromIngredients function.
 * - GenerateRecipesFromIngredientsOutput - The return type for the generateRecipesFromIngredients function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRecipesFromIngredientsInputSchema = z.object({
  ingredients: z
    .string()
    .describe('A comma separated list of ingredients the user has available.'),
  dietaryPreferences: z
    .string()
    .optional()
    .describe('Dietary preferences such as vegetarian, gluten-free, etc.'),
});

export type GenerateRecipesFromIngredientsInput = z.infer<
  typeof GenerateRecipesFromIngredientsInputSchema
>;

const GenerateRecipesFromIngredientsOutputSchema = z.object({
  recipes: z.array(
    z.object({
      name: z.string().describe('The name of the recipe.'),
      ingredients: z.string().describe('A comma separated list of ingredients.'),
      instructions: z.string().describe('The cooking instructions.'),
      nutritionalInfo: z.string().describe('Nutritional information of the recipe.'),
    })
  ).
describe('A list of generated recipes based on the provided ingredients.'),
});

export type GenerateRecipesFromIngredientsOutput = z.infer<
  typeof GenerateRecipesFromIngredientsOutputSchema
>;

const recipeDatabase = [
  {
    name: 'Pasta Carbonara',
    ingredients: 'pasta, eggs, pancetta, parmesan cheese, black pepper',
    instructions: 'Cook pasta. Mix eggs, cheese, and pepper. Combine with pasta and pancetta.',
    nutritionalInfo: 'Calories: 600, Protein: 30g',
  },
  {
    name: 'Tomato Soup',
    ingredients: 'tomatoes, onion, garlic, vegetable broth, basil',
    instructions: 'Saute onion and garlic. Add tomatoes and broth. Simmer and blend. Garnish with basil.',
    nutritionalInfo: 'Calories: 200, Protein: 5g',
  },
  {
    name: 'Chicken Stir-Fry',
    ingredients: 'chicken, broccoli, soy sauce, ginger, garlic, rice',
    instructions: 'Stir-fry chicken with ginger and garlic. Add broccoli and soy sauce. Serve with rice.',
    nutritionalInfo: 'Calories: 450, Protein: 35g',
  },
  {
    name: 'Mushroom Risotto',
    ingredients: 'arborio rice, mushrooms, vegetable broth, parmesan cheese, onion, garlic',
    instructions: 'Saute onion and garlic. Add rice and mushrooms. Gradually add broth. Stir in cheese.',
    nutritionalInfo: 'Calories: 550, Protein: 15g',
  },
  {
    name: 'Beef Tacos',
    ingredients: 'ground beef, tortillas, lettuce, tomato, cheese, taco seasoning',
    instructions: 'Brown ground beef with taco seasoning. Fill tortillas with beef and toppings.',
    nutritionalInfo: 'Calories: 350, Protein: 25g',
  },
  {
    name: 'Vegetable Curry',
    ingredients: 'mixed vegetables, coconut milk, curry paste, rice',
    instructions: 'Saute vegetables with curry paste. Add coconut milk and simmer. Serve with rice.',
    nutritionalInfo: 'Calories: 400, Protein: 10g',
  },
  {
    name: 'Salmon with Roasted Vegetables',
    ingredients: 'salmon, asparagus, bell peppers, olive oil, lemon',
    instructions: 'Roast vegetables with olive oil. Bake salmon with lemon. Serve together.',
    nutritionalInfo: 'Calories: 500, Protein: 40g',
  },
  {
    name: 'Black Bean Burgers',
    ingredients: 'black beans, breadcrumbs, onion, spices, burger buns',
    instructions: 'Mash beans with breadcrumbs and spices. Form into patties and bake. Serve on buns.',
    nutritionalInfo: 'Calories: 300, Protein: 15g',
  },
  {
    name: 'Lentil Soup',
    ingredients: 'lentils, carrots, celery, onion, vegetable broth',
    instructions: 'Saute vegetables. Add lentils and broth. Simmer until lentils are tender.',
    nutritionalInfo: 'Calories: 250, Protein: 12g',
  },
  {
    name: 'Chicken Caesar Salad',
    ingredients: 'chicken, romaine lettuce, croutons, parmesan cheese, caesar dressing',
    instructions: 'Grill chicken and slice. Toss lettuce with dressing and toppings. Add chicken.',
    nutritionalInfo: 'Calories: 400, Protein: 30g',
  },
  {
    name: 'Pork Fried Rice',
    ingredients: 'pork, rice, mixed vegetables, soy sauce, eggs',
    instructions: 'Stir-fry pork and vegetables. Add rice and soy sauce. Scramble eggs and mix in.',
    nutritionalInfo: 'Calories: 500, Protein: 20g',
  },
  {
    name: 'Spinach and Ricotta Stuffed Shells',
    ingredients: 'jumbo pasta shells, spinach, ricotta cheese, marinara sauce',
    instructions: 'Cook shells. Mix spinach and ricotta. Stuff shells and bake with sauce.',
    nutritionalInfo: 'Calories: 450, Protein: 25g',
  },
  {
    name: 'Shrimp Scampi',
    ingredients: 'shrimp, garlic, butter, white wine, linguine',
    instructions: 'Saute garlic in butter. Add shrimp and wine. Serve over linguine.',
    nutritionalInfo: 'Calories: 550, Protein: 35g',
  },
  {
    name: 'Vegetarian Chili',
    ingredients: 'kidney beans, black beans, corn, tomatoes, chili powder',
    instructions: 'Combine all ingredients in a pot and simmer until heated through.',
    nutritionalInfo: 'Calories: 300, Protein: 18g',
  },
  {
    name: 'Steak Fajitas',
    ingredients: 'steak, bell peppers, onions, tortillas, fajita seasoning',
    instructions: 'Slice and cook steak with peppers and onions. Serve in tortillas with seasoning.',
    nutritionalInfo: 'Calories: 400, Protein: 30g',
  },
  {
    name: 'Chicken Noodle Soup',
    ingredients: 'chicken, noodles, carrots, celery, chicken broth',
    instructions: 'Boil chicken in broth. Add noodles and vegetables. Simmer until noodles are tender.',
    nutritionalInfo: 'Calories: 250, Protein: 20g',
  },
  {
    name: 'Tuna Salad Sandwich',
    ingredients: 'tuna, mayonnaise, celery, bread, lettuce',
    instructions: 'Mix tuna with mayonnaise and celery. Serve on bread with lettuce.',
    nutritionalInfo: 'Calories: 350, Protein: 22g',
  },
  {
    name: 'Eggplant Parmesan',
    ingredients: 'eggplant, marinara sauce, mozzarella cheese, parmesan cheese',
    instructions: 'Slice and bread eggplant. Layer with sauce and cheese. Bake until golden.',
    nutritionalInfo: 'Calories: 480, Protein: 20g',
  },
  {
    name: 'Quinoa Salad',
    ingredients: 'quinoa, cucumber, tomatoes, feta cheese, lemon vinaigrette',
    instructions: 'Cook quinoa. Mix with vegetables and cheese. Toss with vinaigrette.',
    nutritionalInfo: 'Calories: 320, Protein: 15g',
  },
  {
    name: 'Peanut Noodles',
    ingredients: 'noodles, peanut butter, soy sauce, sesame oil, vegetables',
    instructions: 'Cook noodles. Mix peanut butter, soy sauce, and oil. Toss with noodles and vegetables.',
    nutritionalInfo: 'Calories: 420, Protein: 18g',
  },
];


const generateRecipesFromIngredientsPrompt = ai.definePrompt({
  name: 'generateRecipesFromIngredientsPrompt',
  input: {schema: GenerateRecipesFromIngredientsInputSchema},
  output: {schema: GenerateRecipesFromIngredientsOutputSchema},
  prompt: `You are a master chef with extensive knowledge of recipes from around the world. Given a list of ingredients, you will generate approximately 50 diverse recipe suggestions that utilize those ingredients.

You will also consider the following basic recipe database to build out a more substantial list. 

Recipe Database:
{{recipeDatabase}}

Ingredients: {{{ingredients}}}
Dietary Preferences: {{{dietaryPreferences}}}

Ensure that you minimize the number of missing ingredients in each recipe.  Suggest recipes that can be created with the ingredients, favoring recipes that require the least additional ingredients.

Respond with only a list of recipes in JSON format.
`,
});


const generateRecipesFromIngredientsFlow = ai.defineFlow(
  {
    name: 'generateRecipesFromIngredientsFlow',
    inputSchema: GenerateRecipesFromIngredientsInputSchema,
    outputSchema: GenerateRecipesFromIngredientsOutputSchema,
  },
  async input => {
    const {
      ingredients,
      dietaryPreferences,
    } = input;

    const {
      output,
    } = await generateRecipesFromIngredientsPrompt({
      ingredients,
      dietaryPreferences,
      recipeDatabase: JSON.stringify(recipeDatabase),
    });

    return output!;
  }
);

export async function generateRecipesFromIngredients(
  input: GenerateRecipesFromIngredientsInput
): Promise<GenerateRecipesFromIngredientsOutput> {
  return generateRecipesFromIngredientsFlow(input);
}
