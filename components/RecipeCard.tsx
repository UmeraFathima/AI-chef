
import React from 'react';
import { Recipe } from '../types';

interface RecipeCardProps {
  recipe: Recipe;
  imageUrl: string | null;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, imageUrl }) => {
  return (
    <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-stone-100 max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
      {imageUrl && (
        <div className="relative h-64 md:h-96 w-full">
          <img 
            src={imageUrl} 
            alt={recipe.name} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
            <h2 className="p-8 text-white text-3xl md:text-5xl font-serif font-bold tracking-tight">
              {recipe.name}
            </h2>
          </div>
        </div>
      )}

      <div className="p-8 md:p-12">
        {!imageUrl && (
          <h2 className="text-4xl font-serif font-bold text-stone-800 mb-8 tracking-tight">
            {recipe.name}
          </h2>
        )}

        <div className="flex flex-wrap gap-4 mb-10 text-stone-600">
          <div className="flex items-center bg-stone-100 px-4 py-2 rounded-full">
            <span className="text-xs font-bold uppercase tracking-wider mr-2">Prep</span>
            <span className="font-medium">{recipe.prepTime}</span>
          </div>
          <div className="flex items-center bg-stone-100 px-4 py-2 rounded-full">
            <span className="text-xs font-bold uppercase tracking-wider mr-2">Cook</span>
            <span className="font-medium">{recipe.cookTime}</span>
          </div>
          <div className="flex items-center bg-orange-50 text-orange-700 px-4 py-2 rounded-full">
            <span className="text-xs font-bold uppercase tracking-wider mr-2">Serves</span>
            <span className="font-medium">2 People</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Ingredients */}
          <div className="md:col-span-1">
            <h3 className="text-xl font-bold text-stone-900 mb-6 flex items-center">
              <span className="w-8 h-8 rounded-full bg-stone-800 text-white flex items-center justify-center text-sm mr-3">1</span>
              Ingredients
            </h3>
            <ul className="space-y-4">
              {recipe.ingredients.map((ing, idx) => (
                <li key={idx} className="flex justify-between items-start border-b border-stone-50 pb-2">
                  <span className="text-stone-700 font-medium">{ing.item}</span>
                  <span className="text-stone-400 text-sm whitespace-nowrap ml-2">{ing.quantity}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Instructions */}
          <div className="md:col-span-2">
            <h3 className="text-xl font-bold text-stone-900 mb-6 flex items-center">
              <span className="w-8 h-8 rounded-full bg-stone-800 text-white flex items-center justify-center text-sm mr-3">2</span>
              Instructions
            </h3>
            <div className="space-y-6">
              {recipe.instructions.map((step, idx) => (
                <div key={idx} className="flex gap-4">
                  <span className="text-orange-500 font-bold shrink-0">{idx + 1}.</span>
                  <p className="text-stone-700 leading-relaxed">{step}</p>
                </div>
              ))}
            </div>

            {/* Tips */}
            <div className="mt-12 bg-stone-50 rounded-2xl p-6 border border-stone-100">
              <h4 className="text-sm font-bold uppercase tracking-widest text-stone-500 mb-4">Chef's Tips</h4>
              <ul className="list-disc list-inside space-y-2 text-stone-600">
                {recipe.tips.map((tip, idx) => (
                  <li key={idx} className="leading-relaxed italic">{tip}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;
