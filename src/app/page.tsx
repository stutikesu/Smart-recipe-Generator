'use client';

import { useState } from 'react';
import type {
  GenerateRecipesFromIngredientsInput,
  GenerateRecipesFromIngredientsOutput,
} from '@/ai/flows/generate-recipes-from-ingredients';
import { generateRecipesFromIngredients } from '@/ai/flows/generate-recipes-from-ingredients';
import { detectIngredientsFromImage } from '@/ai/flows/detect-ingredients-from-image';
import { useToast } from '@/hooks/use-toast';
import Header from '@/components/header';
import RecipeForm from '@/components/recipe-form';
import RecipeList from '@/components/recipe-list';
import { CookingPot } from 'lucide-react';

type Recipe = GenerateRecipesFromIngredientsOutput['recipes'][0];

export default function Home() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isDetecting, setIsDetecting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [detectedIngredients, setDetectedIngredients] = useState('');
  const { toast } = useToast();

  const handleGenerateRecipes = async (
    data: GenerateRecipesFromIngredientsInput
  ) => {
    setIsLoading(true);
    setError(null);
    setRecipes([]);

    try {
      const result = await generateRecipesFromIngredients(data);
      if (result.recipes && result.recipes.length > 0) {
        setRecipes(result.recipes);
      } else {
        toast({
          variant: 'destructive',
          title: 'No Recipes Found',
          description:
            "We couldn't find any recipes with those ingredients. Try adding more!",
        });
      }
    } catch (e) {
      const errorMessage =
        e instanceof Error ? e.message : 'An unknown error occurred.';
      setError(errorMessage);
      toast({
        variant: 'destructive',
        title: 'Oh no! Something went wrong.',
        description:
          'There was a problem generating recipes. Please try again later.',
      });
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageUpload = async (imageDataUri: string) => {
    setIsDetecting(true);
    try {
      const result = await detectIngredientsFromImage({ imageDataUri });
      setDetectedIngredients(result.ingredients);
      toast({
        title: 'Ingredients Detected!',
        description: 'The ingredients list has been updated.',
      });
    } catch (e) {
       toast({
        variant: 'destructive',
        title: 'Detection Failed',
        description:
          'We couldn\'t detect ingredients from the image. Please try another one.',
      });
      console.error(e);
    } finally {
      setIsDetecting(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 md:py-12">
        <section className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-headline font-bold mb-4 text-foreground/90">
            What's in your kitchen?
          </h2>
          <p className="text-muted-foreground mb-8 text-lg">
            Enter the ingredients you have on hand, or upload a photo, and our smart chef will whip
            up some delicious recipe ideas for you.
          </p>
        </section>

        <section className="max-w-xl mx-auto mb-12">
          <RecipeForm
            onSubmit={handleGenerateRecipes}
            isLoading={isLoading}
            onImageUpload={handleImageUpload}
            isDetecting={isDetecting}
            detectedIngredients={detectedIngredients}
          />
        </section>

        <section>
          <RecipeList
            recipes={recipes}
            isLoading={isLoading}
            error={error}
          />
          {!isLoading && !error && recipes.length === 0 && (
             <div className="text-center py-16 px-4 border-2 border-dashed rounded-lg">
              <CookingPot className="mx-auto h-12 w-12 text-muted-foreground" />
              <h3 className="mt-4 text-lg font-medium text-foreground">Awaiting your ingredients</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Your next meal is just a few clicks away.
              </p>
            </div>
          )}
        </section>
      </main>
      <footer className="text-center py-4 border-t">
        <p className="text-sm text-muted-foreground">
          Powered by SmartRecipe
        </p>
      </footer>
    </div>
  );
}
