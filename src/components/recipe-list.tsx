import type { GenerateRecipesFromIngredientsOutput } from '@/ai/flows/generate-recipes-from-ingredients';
import RecipeCard from './recipe-card';
import RecipeCardSkeleton from './recipe-card-skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertTriangle } from 'lucide-react';

type Recipe = GenerateRecipesFromIngredientsOutput['recipes'][0];

interface RecipeListProps {
  recipes: Recipe[];
  isLoading: boolean;
  error: string | null;
}

export default function RecipeList({ recipes, isLoading, error }: RecipeListProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, index) => (
          <RecipeCardSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
        <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>
                There was a problem generating recipes. Please try again later.
            </AlertDescription>
        </Alert>
    )
  }

  if (recipes.length > 0) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recipes.map((recipe, index) => (
          <RecipeCard key={index} recipe={recipe} />
        ))}
      </div>
    );
  }

  return null;
}
