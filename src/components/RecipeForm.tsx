import { useState } from 'react';
import { Clock, Users, Leaf, Beef, Plus, X } from 'lucide-react';
import type { Recipe, RecipeRequest } from '../types/Recipe';
import { generateRecipes } from '../services/recipeService';

interface RecipeFormProps {
  onRecipesGenerated: (recipes: Recipe[]) => void;
  onLoading: (loading: boolean) => void;
  onError: (error: string) => void;
}

const RecipeForm: React.FC<RecipeFormProps> = ({
  onRecipesGenerated,
  onLoading,
  onError,
}) => {
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [ingredientInput, setIngredientInput] = useState('');
  const [duration, setDuration] = useState('quick');
  const [portionSize, setPortionSize] = useState('1-2');
  const [dietaryType, setDietaryType] = useState('veg');

  const addIngredient = () => {
    const trimmed = ingredientInput.trim().toLowerCase();
    if (trimmed && !ingredients.includes(trimmed)) {
      const newIngredients = [...ingredients, trimmed];
      setIngredients(newIngredients);
      setIngredientInput('');
      console.log('Added ingredient:', trimmed, 'New ingredients:', newIngredients);
    }
  };

  const removeIngredient = (ingredient: string) => {
    const newIngredients = ingredients.filter(i => i !== ingredient);
    setIngredients(newIngredients);
    console.log('Removed ingredient:', ingredient, 'New ingredients:', newIngredients);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addIngredient();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (ingredients.length === 0) {
      onError('Please add at least one ingredient');
      return;
    }

    onLoading(true);
    onError('');

    try {
      const request: RecipeRequest = {
        ingredients,
        duration,
        portion_size: portionSize,
        dietary_type: dietaryType,
      };

      console.log('Submitting request with YOUR ingredients:', request);
      const recipes = await generateRecipes(request);
      console.log('Received recipes:', recipes);
      onRecipesGenerated(recipes);
    } catch (error) {
      console.error('Error generating recipes:', error);
      const errorMessage = error instanceof Error ? error.message : 'Failed to generate recipes. Please try again.';
      onError(errorMessage);
    } finally {
      onLoading(false);
    }
  };

  const quickTest = () => {
    setIngredients(['tomatoes', 'onions', 'cheese']);
    console.log('Quick test: Set ingredients to tomatoes, onions, cheese');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Ingredients Input */}
      <div>
        <label className="block text-base font-semibold text-white mb-4 flex items-center">
          <span className="mr-2">🥘</span>
          Leftover Ingredients
        </label>
        <div className="flex gap-3 mb-4">
          <input
            type="text"
            value={ingredientInput}
            onChange={(e) => setIngredientInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="e.g., tomatoes, onions, cheese"
            className="flex-1 px-5 py-4 bg-gray-800 border-2 border-gray-700 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all text-white placeholder-gray-500"
          />
          <button
            type="button"
            onClick={addIngredient}
            className="px-6 py-4 bg-purple-600 text-white rounded-2xl hover:bg-purple-700 transition-all flex items-center shadow-md font-semibold"
          >
            <Plus className="h-6 w-6" />
          </button>
        </div>
        
        {/* Ingredient Tags */}
        {ingredients.length > 0 && (
          <div className="flex flex-wrap gap-3">
            {ingredients.map((ingredient) => (
              <span
                key={ingredient}
                className="inline-flex items-center px-4 py-2 rounded-full text-sm bg-purple-900 text-purple-200 border border-purple-700 font-medium"
              >
                {ingredient}
                <button
                  type="button"
                  onClick={() => removeIngredient(ingredient)}
                  className="ml-2 hover:text-purple-600 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Duration Selection - PILL BUTTONS */}
      <div>
        <label className="block text-base font-semibold text-white mb-4 flex items-center">
          <Clock className="h-5 w-5 mr-2 text-purple-400" />
          <span>Preparation Time</span>
        </label>
        <div className="flex gap-3">
          {[
            { value: 'quick', label: 'Quick', desc: '<15 min' },
            { value: 'medium', label: 'Medium', desc: '15-30 min' },
            { value: 'long', label: 'Long', desc: '>30 min' },
          ].map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Setting duration to:', option.value);
                setDuration(option.value);
              }}
              className={`flex-1 px-6 py-4 rounded-2xl border-2 transition-all font-semibold ${
                duration === option.value
                  ? 'border-purple-600 bg-purple-900 text-purple-200 shadow-md'
                  : 'border-gray-700 hover:border-gray-600 hover:bg-gray-800 text-gray-300'
              }`}
            >
              <div className="font-bold text-base">{option.label}</div>
              <div className="text-xs text-gray-500 mt-1">{option.desc}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Portion Size - PILL BUTTONS */}
      <div>
        <label className="block text-base font-semibold text-white mb-4 flex items-center">
          <Users className="h-5 w-5 mr-2 text-purple-400" />
          <span>Portion Size</span>
        </label>
        <div className="flex gap-3">
          {[
            { value: '1-2', label: '1-2', desc: 'Small' },
            { value: '3-4', label: '3-4', desc: 'Medium' },
            { value: 'family', label: 'Family', desc: 'Large' },
          ].map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Setting portion size to:', option.value);
                setPortionSize(option.value);
              }}
              className={`flex-1 px-6 py-4 rounded-2xl border-2 transition-all font-semibold ${
                portionSize === option.value
                  ? 'border-purple-600 bg-purple-50 text-purple-700 shadow-md'
                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-700'
              }`}
            >
              <div className="font-bold text-base">{option.label}</div>
              <div className="text-xs text-gray-500 mt-1">{option.desc}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Dietary Type - PILL BUTTONS */}
      <div>
        <label className="block text-base font-semibold text-white mb-4">
          🥗 Dietary Preference
        </label>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              console.log('Setting dietary type to: veg');
              setDietaryType('veg');
            }}
            className={`flex-1 px-6 py-4 rounded-2xl border-2 transition-all flex items-center justify-center font-bold text-base ${
              dietaryType === 'veg'
                ? 'border-green-500 bg-green-900/30 text-green-400 shadow-md'
                : 'border-gray-700 hover:border-gray-600 hover:bg-gray-800 text-gray-300'
            }`}
          >
            <Leaf className="h-5 w-5 mr-2" />
            Vegetarian
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              console.log('Setting dietary type to: non-veg');
              setDietaryType('non-veg');
            }}
            className={`flex-1 px-6 py-4 rounded-2xl border-2 transition-all flex items-center justify-center font-bold text-base ${
              dietaryType === 'non-veg'
                ? 'border-purple-500 bg-purple-900/30 text-purple-400 shadow-md'
                : 'border-gray-700 hover:border-gray-600 hover:bg-gray-800 text-gray-300'
            }`}
          >
            <Beef className="h-5 w-5 mr-2" />
            Non-Vegetarian
          </button>
        </div>
      </div>

      {/* Settings Summary - MODERN CARD */}
      <div className="bg-gradient-to-br from-gray-800 via-purple-900 to-gray-800 border-2 border-purple-500/20 p-6 rounded-2xl shadow-xl">
        <div className="font-bold mb-5 text-white flex items-center text-lg">
          <span className="mr-3 text-xl">⚙️</span>
          Current Settings
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-black/40 backdrop-blur-sm rounded-xl p-4 border border-gray-700 shadow-lg">
            <div className="text-xs font-bold text-purple-400 mb-2 uppercase tracking-wider">INGREDIENTS</div>
            <div className="text-sm text-white font-semibold">{ingredients.length > 0 ? ingredients.slice(0, 2).join(', ') + (ingredients.length > 2 ? '...' : '') : 'None'}</div>
          </div>
          <div className="bg-black/40 backdrop-blur-sm rounded-xl p-4 border border-gray-700 shadow-lg">
            <div className="text-xs font-bold text-purple-400 mb-2 uppercase tracking-wider">DURATION</div>
            <span className={`${duration === 'quick' ? 'bg-green-500/20 text-green-400 border border-green-500/30' : duration === 'medium' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' : 'bg-orange-500/20 text-orange-400 border border-orange-500/30'} px-3 py-1 rounded-full text-sm font-bold`}>{duration}</span>
          </div>
          <div className="bg-black/40 backdrop-blur-sm rounded-xl p-4 border border-gray-700 shadow-lg">
            <div className="text-xs font-bold text-purple-400 mb-2 uppercase tracking-wider">PORTION</div>
            <span className={`${portionSize === '1-2' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' : portionSize === '3-4' ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30' : 'bg-pink-500/20 text-pink-400 border border-pink-500/30'} px-3 py-1 rounded-full text-sm font-bold`}>{portionSize}</span>
          </div>
          <div className="bg-black/40 backdrop-blur-sm rounded-xl p-4 border border-gray-700 shadow-lg">
            <div className="text-xs font-bold text-purple-400 mb-2 uppercase tracking-wider">DIETARY</div>
            <span className={`${dietaryType === 'veg' ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'} px-3 py-1 rounded-full text-sm font-bold`}>{dietaryType}</span>
          </div>
        </div>
      </div>

      {/* Quick Test Button */}
      <button
        type="button"
        onClick={quickTest}
        className="w-full py-3 px-6 bg-gray-800 text-gray-300 rounded-2xl hover:bg-gray-700 transition-all font-semibold border-2 border-gray-700 hover:border-gray-600"
      >
        <span className="flex items-center justify-center">
          <span className="mr-2">🧪</span>
          Quick Test (Add sample ingredients)
        </span>
      </button>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={ingredients.length === 0}
        className={`w-full py-5 px-8 rounded-2xl font-bold text-lg transition-all transform ${
          ingredients.length === 0
            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
            : 'bg-gradient-to-r from-purple-600 via-purple-700 to-purple-800 text-white hover:from-purple-700 hover:via-purple-800 hover:to-purple-900 hover:scale-105 active:scale-95 shadow-2xl'
        }`}
      >
        <span className="flex items-center justify-center">
          <span className="mr-2 text-2xl">🍳</span>
          {ingredients.length === 0 ? 'Add ingredients first' : 'Generate Recipes'}
        </span>
      </button>
    </form>
  );
};

export default RecipeForm;