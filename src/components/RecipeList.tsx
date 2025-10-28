import { useState } from 'react';
import { Clock, Users, Leaf, Beef, ChevronDown, ChevronUp } from 'lucide-react';
import type { Recipe } from '../types/Recipe';

interface RecipeListProps {
  recipes: Recipe[];
}

const RecipeList: React.FC<RecipeListProps> = ({ recipes }) => {
  const [expandedRecipe, setExpandedRecipe] = useState<number | null>(null);

  const toggleExpanded = (index: number) => {
    setExpandedRecipe(expandedRecipe === index ? null : index);
  };

  const getDietaryIcon = (dietaryType: string) => {
    return dietaryType === 'veg' ? (
      <Leaf className="h-4 w-4 text-green-600" />
    ) : (
      <Beef className="h-4 w-4 text-blue-600" />
    );
  };

  return (
    <div className="space-y-6">
      {recipes.map((recipe, index) => (
        <div
          key={index}
          className="bg-gray-900 rounded-3xl p-8 hover:shadow-xl transition-all duration-300 fade-in border border-gray-800 shadow-2xl"
        >
          {/* Recipe Header */}
          <div className="flex justify-between items-start mb-6">
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-white mb-3">
                {recipe.name}
              </h3>
              <p className="text-gray-600 mb-4 text-base leading-relaxed">{recipe.description}</p>
              
              {/* Recipe Meta */}
              <div className="flex items-center space-x-6 text-sm text-gray-500">
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-2" />
                  <span className="font-medium">{recipe.prep_time}</span>
                </div>
                <div className="flex items-center">
                  <Users className="h-4 w-4 mr-2" />
                  <span className="font-medium">{recipe.servings} servings</span>
                </div>
                <div className="flex items-center">
                  {getDietaryIcon(recipe.dietary_type)}
                  <span className="ml-2 capitalize font-medium">
                    {recipe.dietary_type.replace('-', ' ')}
                  </span>
                </div>
              </div>
            </div>
            
            <button
              onClick={() => toggleExpanded(index)}
              className="ml-4 p-3 text-gray-400 hover:text-gray-600 transition-colors rounded-lg hover:bg-gray-100"
            >
              {expandedRecipe === index ? (
                <ChevronUp className="h-6 w-6" />
              ) : (
                <ChevronDown className="h-6 w-6" />
              )}
            </button>
          </div>

          {/* Expanded Content */}
          {expandedRecipe === index && (
            <div className="border-t border-gray-200 pt-6 space-y-6">
              {/* Ingredients */}
              <div>
                <h4 className="font-bold text-gray-800 mb-4 flex items-center text-lg">
                  <span className="mr-3 text-xl">🥕</span>
                  Ingredients
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {recipe.ingredients.map((ingredient, idx) => (
                    <div
                      key={idx}
                      className="flex items-center px-4 py-3 bg-gray-50 rounded-xl border border-gray-100"
                    >
                      <span className="text-gray-700 capitalize font-medium">
                        {ingredient}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Instructions */}
              <div>
                <h4 className="font-bold text-gray-800 mb-4 flex items-center text-lg">
                  <span className="mr-3 text-xl">👨‍🍳</span>
                  Instructions
                </h4>
                <ol className="space-y-4">
                  {recipe.steps.map((step, idx) => (
                    <li
                      key={idx}
                      className="flex items-start"
                    >
                      <span className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-bold mr-4 mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="text-gray-700 leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default RecipeList;