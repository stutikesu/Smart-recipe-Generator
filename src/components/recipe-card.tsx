import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { GenerateRecipesFromIngredientsOutput } from '@/ai/flows/generate-recipes-from-ingredients';

type Recipe = GenerateRecipesFromIngredientsOutput['recipes'][0];

interface RecipeCardProps {
  recipe: Recipe;
}

export default function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <Card className="transition-all hover:shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">{recipe.name}</CardTitle>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="ingredients">
            <AccordionTrigger>Ingredients</AccordionTrigger>
            <AccordionContent>
              <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                {recipe.ingredients.split(',').map((ingredient, index) => (
                  <li key={index} className="capitalize">{ingredient.trim()}</li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="instructions">
            <AccordionTrigger>Instructions</AccordionTrigger>
            <AccordionContent className="whitespace-pre-wrap text-muted-foreground">
              {recipe.instructions}
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="nutrition">
            <AccordionTrigger>Nutritional Info</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              {recipe.nutritionalInfo}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  );
}
