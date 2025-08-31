'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Image as ImageIcon, Loader2, ScanSearch } from 'lucide-react';
import type { GenerateRecipesFromIngredientsInput } from '@/ai/flows/generate-recipes-from-ingredients';
import { useEffect, useState } from 'react';
import Image from 'next/image';

const formSchema = z.object({
  ingredients: z
    .string()
    .min(3, {
      message: 'Please enter at least one ingredient (min. 3 characters).',
    })
    .max(500, {
      message: 'Please keep your ingredients list under 500 characters.',
    }),
  dietaryPreferences: z.string().optional(),
});

type RecipeFormProps = {
  onSubmit: (data: GenerateRecipesFromIngredientsInput) => void;
  isLoading: boolean;
  onImageUpload: (imageDataUri: string) => void;
  isDetecting: boolean;
  detectedIngredients: string;
};

export default function RecipeForm({
  onSubmit,
  isLoading,
  onImageUpload,
  isDetecting,
  detectedIngredients,
}: RecipeFormProps) {
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      ingredients: '',
      dietaryPreferences: 'none',
    },
  });

  useEffect(() => {
    if (detectedIngredients) {
      form.setValue('ingredients', detectedIngredients);
    }
  }, [detectedIngredients, form]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const dataUri = reader.result as string;
        setImagePreview(dataUri);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDetectClick = () => {
    if (imagePreview) {
      onImageUpload(imagePreview);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="space-y-4">
          <FormLabel className="text-lg">Upload an Image (Optional)</FormLabel>
          <Card>
            <CardContent className="p-4">
              <div className="grid gap-4">
                <div className="flex items-center gap-4">
                  <div className="relative flex-shrink-0 w-24 h-24 border rounded-md flex items-center justify-center bg-muted/50">
                    {imagePreview ? (
                      <Image
                        src={imagePreview}
                        alt="Ingredient preview"
                        fill
                        className="object-cover rounded-md"
                      />
                    ) : (
                      <ImageIcon className="w-8 h-8 text-muted-foreground" />
                    )}
                  </div>
                  <div className="flex-grow space-y-2">
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="file:text-primary file:font-semibold"
                    />
                    <Button
                      type="button"
                      onClick={handleDetectClick}
                      disabled={!imagePreview || isDetecting}
                      className="w-full"
                      variant="secondary"
                    >
                      {isDetecting ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Detecting...
                        </>
                      ) : (
                        <>
                          <ScanSearch className="mr-2 h-4 w-4" />
                          Detect Ingredients from Image
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <FormField
          control={form.control}
          name="ingredients"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-lg">Ingredients</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="e.g., chicken, broccoli, soy sauce, rice or upload an image to auto-detect."
                  className="resize-none"
                  rows={4}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="dietaryPreferences"
          render={({ field }) => (
            <FormItem className="space-y-3">
              <FormLabel className="text-lg">Dietary Preferences</FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4"
                >
                  <FormItem className="flex items-center space-x-3 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="none" />
                    </FormControl>
                    <FormLabel className="font-normal">None</FormLabel>
                  </FormItem>
                  <FormItem className="flex items-center space-x-3 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="vegetarian" />
                    </FormControl>
                    <FormLabel className="font-normal">Vegetarian</FormLabel>
                  </FormItem>
                  <FormItem className="flex items-center space-x-3 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="vegan" />
                    </FormControl>
                    <FormLabel className="font-normal">Vegan</FormLabel>
                  </FormItem>
                  <FormItem className="flex items-center space-x-3 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="gluten-free" />
                    </FormControl>
                    <FormLabel className="font-normal">Gluten-Free</FormLabel>
                  </FormItem>
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button
          type="submit"
          disabled={isLoading || isDetecting}
          className="w-full"
          size="lg"
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating Recipes...
            </>
          ) : (
            'Generate Recipes'
          )}
        </Button>
      </form>
    </Form>
  );
}
