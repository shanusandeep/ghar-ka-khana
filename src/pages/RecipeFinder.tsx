import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import PageHeader from "@/components/PageHeader";
import PageBand from "@/components/PageBand";
import SiteFooter from "@/components/SiteFooter";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { GoogleGenerativeAI } from '@google/generative-ai';
import { GEMINI_CONFIG, isGeminiConfigured } from "../config/gemini";

const RecipeFinder = () => {
  const [ingredients, setIngredients] = useState("");
  const [cuisineType, setCuisineType] = useState("");
  const [dietaryRestrictions, setDietaryRestrictions] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [recipe, setRecipe] = useState<any>(null);
  const [error, setError] = useState("");

  const findRecipe = async () => {
    if (!isGeminiConfigured()) {
      setError("Gemini API key not configured. Please check the setup instructions in src/config/gemini.ts");
      return;
    }

    if (!ingredients.trim()) {
      setError("Please enter some ingredients");
      return;
    }

    setIsLoading(true);
    setError("");
    setRecipe(null);

    try {
      const genAI = new GoogleGenerativeAI(GEMINI_CONFIG.apiKey);
      const model = genAI.getGenerativeModel({ 
        model: GEMINI_CONFIG.model,
        generationConfig: GEMINI_CONFIG.generationConfig,
      });

      const prompt = `
        Create a detailed Indian recipe using these ingredients: ${ingredients}
        ${cuisineType ? `Cuisine preference: ${cuisineType}` : ''}
        ${dietaryRestrictions ? `Dietary restrictions: ${dietaryRestrictions}` : ''}
        
        Please provide the response in the following JSON format only (no markdown, no additional text):
        {
          "name": "Recipe Name",
          "description": "Brief description",
          "prepTime": "15 minutes",
          "cookTime": "30 minutes",
          "servings": "4",
          "difficulty": "Easy",
          "ingredients": [
            {"item": "ingredient name", "quantity": "amount"}
          ],
          "instructions": [
            "Step 1 instruction",
            "Step 2 instruction"
          ],
          "tips": [
            "Helpful tip 1",
            "Helpful tip 2"
          ]
        }
      `;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const recipeText = response.text();
      
      if (recipeText) {
        try {
          // Clean the response text in case it has markdown formatting
          const cleanedText = recipeText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
          const parsedRecipe = JSON.parse(cleanedText);
          setRecipe(parsedRecipe);
        } catch (parseError) {
          console.error('Parse error:', parseError, 'raw response:', recipeText);
          setError("Failed to parse recipe data. Please try again.");
        }
      }
    } catch (err: any) {
      console.error('Error finding recipe:', err);
      
      if (err.message?.includes('API_KEY_INVALID')) {
        setError("Invalid Gemini API key. Please check your configuration.");
      } else if (err.message?.includes('QUOTA_EXCEEDED')) {
        setError("Gemini API quota exceeded. Please check your account.");
      } else if (err.message?.includes('RATE_LIMIT_EXCEEDED')) {
        setError("Rate limit exceeded. Please wait a moment and try again.");
      } else {
        setError(`Sorry, we couldn't find a recipe right now: ${err.message}`);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const labelClass = "mb-2 block text-lg font-semibold";

  return (
    <div className="min-h-screen bg-white text-ink">
      <PageHeader showBackButton backTo="/" activeSection="recipe-finder" />
      <PageBand
        title="Recipe finder"
        surface="bg-neel text-white"
        image="/images/dishes/paneer-chilli.webp"
        imageAlt="Paneer chilli"
      >
        Tell us what ingredients you have, and we'll suggest an Indian recipe. Free to use.
      </PageBand>

      <main className="container max-w-4xl py-12 md:py-16">
        {!isGeminiConfigured() && (
          <p role="alert" className="mb-8 rounded-lg bg-haldi p-5 text-lg">
            The recipe finder isn't set up yet. Add <code className="font-semibold">VITE_GEMINI_API_KEY</code> to
            the <code className="font-semibold">.env</code> file and restart the server.
          </p>
        )}

        <div className="space-y-6">
          <div>
            <label htmlFor="ingredients" className={labelClass}>Available ingredients</label>
            <Textarea
              id="ingredients"
              placeholder="e.g., onions, tomatoes, paneer, rice, chicken, spices..."
              value={ingredients}
              onChange={(e) => setIngredients(e.target.value)}
              className="min-h-[120px] text-lg"
            />
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label htmlFor="cuisine" className={labelClass}>Cuisine preference (optional)</label>
              <Input
                id="cuisine"
                placeholder="e.g., North Indian, South Indian, Bengali..."
                value={cuisineType}
                onChange={(e) => setCuisineType(e.target.value)}
                className="h-12 text-lg"
              />
            </div>
            <div>
              <label htmlFor="dietary" className={labelClass}>Dietary restrictions (optional)</label>
              <Input
                id="dietary"
                placeholder="e.g., vegetarian, vegan, gluten-free..."
                value={dietaryRestrictions}
                onChange={(e) => setDietaryRestrictions(e.target.value)}
                className="h-12 text-lg"
              />
            </div>
          </div>
          {error && <p role="alert" className="text-lg font-semibold text-mirch">{error}</p>}
          <button onClick={findRecipe} disabled={isLoading} className="btn btn-ink w-full disabled:opacity-60 sm:w-auto">
            {isLoading ? "Finding your recipe..." : "Find recipe"}
          </button>
        </div>

        {recipe && (
          <article className="mt-16 border-t-2 border-ink pt-10">
            <h2 className="poster text-5xl md:text-7xl">{recipe.name}</h2>
            <p className="mt-4 max-w-[60ch] text-xl leading-snug">{recipe.description}</p>

            <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
              {[
                ["Prep time", recipe.prepTime],
                ["Cook time", recipe.cookTime],
                ["Servings", recipe.servings],
                ["Difficulty", recipe.difficulty],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-base text-ink/70">{label}</dt>
                  <dd className="text-2xl font-bold">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-12 grid gap-12 md:grid-cols-[1fr_1.4fr]">
              <div>
                <h3 className="text-3xl font-bold">Ingredients</h3>
                <ul className="mt-4">
                  {recipe.ingredients?.map((ingredient: any, index: number) => (
                    <li key={index} className="flex justify-between gap-4 border-t border-ink/25 py-3 text-lg">
                      <span>{ingredient.item}</span>
                      <span className="text-right font-semibold">{ingredient.quantity}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-3xl font-bold">Instructions</h3>
                <ol className="mt-4 list-decimal space-y-4 pl-6 text-lg leading-relaxed marker:font-bold">
                  {recipe.instructions?.map((step: string, index: number) => (
                    <li key={index} className="pl-2">{step}</li>
                  ))}
                </ol>
              </div>
            </div>

            {recipe.tips && recipe.tips.length > 0 && (
              <div className="mt-12 rounded-lg bg-haldi p-6 md:p-8">
                <h3 className="text-3xl font-bold">Chef's tips</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-lg leading-relaxed">
                  {recipe.tips.map((tip: string, index: number) => (
                    <li key={index}>{tip}</li>
                  ))}
                </ul>
              </div>
            )}
          </article>
        )}
      </main>

      <SiteFooter />
      <FloatingWhatsApp />
    </div>
  );
};

export default RecipeFinder;
