
export interface Ingredient {
  item: string;
  quantity: string;
}

export interface Recipe {
  name: string;
  prepTime: string;
  cookTime: string;
  ingredients: Ingredient[];
  instructions: string[];
  tips: string[];
  imagePrompt: string;
}

export interface AppState {
  ingredients: string;
  isLoading: boolean;
  recipe: Recipe | null;
  recipeImageUrl: string | null;
  error: string | null;
}
