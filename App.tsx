
import React, { useState, useCallback } from 'react';
import { generateRecipe, generateRecipeImage } from './services/geminiService';
import { AppState, Recipe } from './types';
import RecipeCard from './components/RecipeCard';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    ingredients: '',
    isLoading: false,
    recipe: null,
    recipeImageUrl: null,
    error: null,
  });

  const handleGenerate = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!state.ingredients.trim()) return;

    setState(prev => ({ ...prev, isLoading: true, error: null, recipe: null, recipeImageUrl: null }));

    try {
      const recipe = await generateRecipe(state.ingredients);
      setState(prev => ({ ...prev, recipe }));

      // Generate image in parallel or sequence
      try {
        const imageUrl = await generateRecipeImage(recipe.imagePrompt);
        setState(prev => ({ ...prev, recipeImageUrl: imageUrl, isLoading: false }));
      } catch (imgError) {
        console.error("Image generation failed", imgError);
        setState(prev => ({ ...prev, isLoading: false })); // Still show recipe even if image fails
      }
    } catch (err) {
      console.error(err);
      setState(prev => ({ 
        ...prev, 
        isLoading: false, 
        error: "Oops! I couldn't cook up a recipe right now. Please check your ingredients or try again." 
      }));
    }
  }, [state.ingredients]);

  const setIngredients = (val: string) => {
    setState(prev => ({ ...prev, ingredients: val }));
  };

  const clear = () => {
    setState({
      ingredients: '',
      isLoading: false,
      recipe: null,
      recipeImageUrl: null,
      error: null,
    });
  };

  return (
    <div className="min-h-screen pb-20 px-4">
      {/* Navigation / Header */}
      <nav className="max-w-6xl mx-auto pt-8 pb-12 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={clear}>
          <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-orange-200">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>
          </div>
          <span className="text-xl font-bold tracking-tight text-stone-800">Chef AI</span>
        </div>
        {state.recipe && (
          <button 
            onClick={clear}
            className="text-stone-500 hover:text-stone-800 transition-colors text-sm font-medium"
          >
            Start New Recipe
          </button>
        )}
      </nav>

      <main className="max-w-6xl mx-auto">
        {!state.recipe && !state.isLoading && (
          <div className="flex flex-col items-center text-center py-12 md:py-24 animate-in fade-in duration-1000">
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-stone-900 mb-6 leading-tight">
              What's in your <span className="text-orange-500">pantry?</span>
            </h1>
            <p className="text-lg text-stone-500 max-w-xl mb-12 leading-relaxed">
              List the ingredients you have, and I'll create a professional, easy-to-follow recipe just for you.
            </p>

            <form onSubmit={handleGenerate} className="w-full max-w-2xl relative">
              <div className="relative group">
                <textarea
                  value={state.ingredients}
                  onChange={(e) => setIngredients(e.target.value)}
                  placeholder="e.g., chicken, spinach, heavy cream, garlic..."
                  className="w-full h-40 p-6 rounded-3xl border-2 border-stone-200 focus:border-orange-500 outline-none text-lg transition-all shadow-sm focus:shadow-xl bg-white resize-none pr-32"
                />
                <button
                  type="submit"
                  disabled={!state.ingredients.trim()}
                  className="absolute bottom-4 right-4 bg-stone-900 text-white px-8 py-3 rounded-2xl font-bold hover:bg-orange-600 disabled:bg-stone-200 disabled:cursor-not-allowed transition-all shadow-lg active:scale-95"
                >
                  Cook It!
                </button>
              </div>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <span className="text-sm text-stone-400">Try:</span>
                {['Tofu and Broccoli', 'Pasta and Lemon', 'Eggs and Avocado'].map(tag => (
                  <button 
                    key={tag}
                    type="button"
                    onClick={() => setIngredients(tag)}
                    className="text-xs bg-stone-100 text-stone-600 px-3 py-1 rounded-full hover:bg-stone-200 transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </form>
          </div>
        )}

        {state.isLoading && (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="relative">
              <div className="w-24 h-24 border-4 border-orange-100 border-t-orange-500 rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl animate-pulse">🍳</span>
              </div>
            </div>
            <h2 className="mt-8 text-2xl font-serif font-bold text-stone-800">
              Gordon is jealous already...
            </h2>
            <p className="mt-2 text-stone-500 animate-pulse">
              {state.recipe ? "Plating your creation..." : "Combining flavors..."}
            </p>
          </div>
        )}

        {state.error && (
          <div className="max-w-md mx-auto mt-8 bg-red-50 text-red-600 p-6 rounded-2xl border border-red-100 text-center animate-bounce">
            <p className="font-medium">{state.error}</p>
            <button 
              onClick={clear}
              className="mt-4 text-sm underline font-bold"
            >
              Try Again
            </button>
          </div>
        )}

        {state.recipe && (
          <div className="mt-8">
            <RecipeCard recipe={state.recipe} imageUrl={state.recipeImageUrl} />
          </div>
        )}
      </main>

      {/* Footer Decoration */}
      <footer className="fixed bottom-0 left-0 right-0 p-8 flex justify-center pointer-events-none">
        <div className="bg-white/80 backdrop-blur-md px-6 py-3 rounded-full border border-stone-100 shadow-lg text-sm text-stone-400 pointer-events-auto">
          Crafted with ❤️ by Chef AI
        </div>
      </footer>
    </div>
  );
};

export default App;
