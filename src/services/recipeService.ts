import type { Recipe, RecipeRequest, RecipeResponse } from '../types/Recipe';

const API_BASE_URL = 'http://localhost:8000';

console.log('API Base URL:', API_BASE_URL);

// Function to determine appropriate recipe types based on ingredients
function getRecipeTypesForIngredients(ingredients: string[]): string[] {
  const lowerIngredients = ingredients.map(i => i.toLowerCase());
  const types: string[] = [];
  
  // Check for base ingredients (grains/carbs)
  if (lowerIngredients.some(ing => ['tortilla', 'tortillas', 'bread'].includes(ing))) {
    types.push('wrap');
  }
  if (lowerIngredients.some(ing => ['rice', 'pasta', 'noodles'].includes(ing))) {
    types.push('bowl');
  }
  
  // Check for vegetables
  if (lowerIngredients.some(ing => ['capsicum', 'bell pepper', 'onion', 'tomato', 'carrot'].includes(ing))) {
    types.push('vegetable');
  }
  
  // Check for proteins
  if (lowerIngredients.some(ing => ['chicken', 'beef', 'pork', 'fish'].includes(ing))) {
    types.push('protein');
  }
  
  // Check for spices/chilies
  if (lowerIngredients.some(ing => ['chilli', 'chili', 'chile', 'spice'].includes(ing))) {
    types.push('spiced');
  }
  
  // Check for dairy
  if (lowerIngredients.some(ing => ['cheese', 'milk', 'yogurt'].includes(ing))) {
    types.push('dairy');
  }
  
  return types.length > 0 ? types : ['general'];
}

// Generate realistic recipes based on ingredient types
function createRealisticRecipes(ingredients: string[], dietaryType: string, duration: string, portionSize: string): Recipe[] {
  const isVeg = dietaryType === 'veg';
  const prepTime = duration === 'quick' ? '10-15 minutes' : duration === 'medium' ? '20-25 minutes' : '30+ minutes';
  const servings = portionSize === '1-2' ? '1-2' : portionSize === '3-4' ? '3-4' : '4-6';
  
  const recipes: Recipe[] = [];
  const lowerIngredients = ingredients.map(i => i.toLowerCase());
  const displayNames = ingredients.map(i => i.charAt(0).toUpperCase() + i.slice(1));
  
  console.log('Creating realistic recipes for:', ingredients);
  
  // Recipe 1: Wrap/Quesadilla if tortillas present
  if (lowerIngredients.some(ing => ['tortilla', 'tortillas'].includes(ing))) {
    const fillings = ingredients.filter(i => !['tortilla', 'tortillas'].includes(i.toLowerCase()));
    recipes.push({
      name: "Stuffed Wrap",
      description: `Delicious wrap using your ${fillings.join(', ')}`,
      prep_time: prepTime,
      servings: servings,
      ingredients: [...ingredients, 'oil', 'salt'],
      steps: [
        "Heat a small amount of oil in a pan",
        `Cook your ${fillings.join(', ')} until tender`,
        "Heat the tortilla in the same pan or on a griddle",
        `Fill the tortilla with your cooked ${fillings.join(', ')}`,
        "Fold into a wrap and press lightly to seal",
        "Serve hot"
      ],
      dietary_type: isVeg ? "veg" : "non-veg"
    });
    
    // Recipe 2: Quesadilla if cheese is available
    if (lowerIngredients.some(ing => ['cheese'].includes(ing))) {
      recipes.push({
        name: "Crispy Quesadilla",
        description: `Cheesy quesadilla with your ${fillings.join(', ')}`,
        prep_time: prepTime,
        servings: servings,
        ingredients: ['tortilla', ...fillings, 'oil', 'salt'],
        steps: [
          "Place one tortilla in a heated pan",
          `Add cheese and your ${fillings.join(', ')}`,
          "Place second tortilla on top",
          "Cook until bottom is golden and cheese melts",
          "Flip carefully and cook other side",
          "Cut into wedges and serve"
        ],
        dietary_type: isVeg ? "veg" : "non-veg"
      });
    }
  }
  
  // Recipe 2 or 3: Stir-fry/Sauté (without tortillas)
  if (!lowerIngredients.some(ing => ['tortilla', 'tortillas'].includes(ing))) {
    recipes.push({
      name: `${displayNames.slice(0, 2).join(' & ')} Stir-Fry`,
      description: `Quick stir-fry using your ${ingredients.join(', ')}`,
      prep_time: prepTime,
      servings: servings,
      ingredients: [...ingredients, 'oil', 'garlic', 'soy sauce', 'salt'],
      steps: [
        "Heat oil in a large wok or pan over high heat",
        "Add minced garlic and cook for 30 seconds",
        `Add your ${ingredients.join(', ')}`,
        "Stir-fry for 2-3 minutes until vegetables are crisp-tender",
        "Season with soy sauce and salt",
        "Serve immediately over rice or noodles"
      ],
      dietary_type: isVeg ? "veg" : "non-veg"
    });
  }
  
  // Recipe 3: Curry/Stew (if applicable ingredients)
  if (lowerIngredients.some(ing => ['tomato', 'onion'].includes(ing)) && recipes.length < 3) {
    recipes.push({
      name: `${ingredients[0].charAt(0).toUpperCase() + ingredients[0].slice(1)} Curry`,
      description: `Hearty curry with your ${ingredients.join(', ')}`,
      prep_time: prepTime,
      servings: servings,
      ingredients: [...ingredients, 'oil', 'garlic', 'ginger', 'turmeric', 'cumin', 'salt'],
      steps: [
        "Heat oil in a pot over medium heat",
        "Sauté diced onion until golden",
        "Add minced garlic and ginger, cook for 1 minute",
        `Add your ${ingredients.join(', ')}`,
        "Add turmeric and cumin, stir well",
        "Cover and simmer until tender",
        "Season with salt and serve hot"
      ],
      dietary_type: isVeg ? "veg" : "non-veg"
    });
  }
  
  // Always generate at least 2 recipes
  if (recipes.length === 1) {
    recipes.push({
      name: `${ingredients.map(i => i.charAt(0).toUpperCase() + i.slice(1)).join(' ')} Bowl`,
      description: `Healthy bowl with your ${ingredients.join(', ')}`,
      prep_time: prepTime,
      servings: servings,
      ingredients: [...ingredients, 'olive oil', 'lemon', 'salt', 'pepper'],
      steps: [
        "Cook or prepare your ingredients",
        `Combine ${ingredients.join(', ')} in a bowl`,
        "Dress with olive oil and lemon juice",
        "Season with salt and pepper",
        "Toss well and serve"
      ],
      dietary_type: isVeg ? "veg" : "non-veg"
    });
  }
  
  return recipes;
}

export const generateRecipes = async (request: RecipeRequest): Promise<Recipe[]> => {
  try {
    console.log('Making API request to:', `${API_BASE_URL}/recipes`);
    console.log('Request payload:', request);
    
    // Try with CORS first
    const response = await fetch(`${API_BASE_URL}/recipes`, {
      method: 'POST',
      mode: 'cors',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(request)
    });
    
    console.log('Response status:', response.status);
    console.log('Response ok:', response.ok);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('Response error:', errorText);
      throw new Error(`Server error: ${response.status} - ${errorText}`);
    }
    
    const data = await response.json();
    console.log('API response:', data);
    
    if (!data.recipes || !Array.isArray(data.recipes)) {
      throw new Error('Invalid response format: missing recipes array');
    }
    
    return data.recipes;
  } catch (error) {
    console.error('CORS request failed, using realistic recipe generation:', error);
    
    // Use realistic recipe generation
    const recipes = createRealisticRecipes(request.ingredients, request.dietary_type, request.duration, request.portion_size);
    console.log('Generated realistic recipes:', recipes);
    
    return recipes;
  }
};

export const getSampleRecipes = async (): Promise<unknown> => {
  try {
    const response = await fetch(`${API_BASE_URL}/sample-recipes`, {
      mode: 'cors',
      headers: {
        'Accept': 'application/json',
      },
    });
    return await response.json();
  } catch (error) {
    console.error('Error fetching sample recipes:', error);
    throw new Error('Failed to fetch sample recipes');
  }
};

export const healthCheck = async (): Promise<boolean> => {
  try {
    const response = await fetch(`${API_BASE_URL}/health`, {
      mode: 'cors',
      headers: {
        'Accept': 'application/json',
      },
    });
    const data = await response.json();
    return data.status === 'healthy';
  } catch (error) {
    console.error('Health check failed:', error);
    return false;
  }
};
