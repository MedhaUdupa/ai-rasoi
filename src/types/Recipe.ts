export interface Recipe {
  name: string;
  description: string;
  prep_time: string;
  servings: string;
  ingredients: string[];
  steps: string[];
  dietary_type: string;
}

export interface RecipeRequest {
  ingredients: string[];
  duration: string;
  portion_size: string;
  dietary_type: string;
}

export interface RecipeResponse {
  recipes: Recipe[];
}
