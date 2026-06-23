import { useState } from 'react';
import { WEEKDAYS } from './constants';
import RecipeUrlInputs from './components/RecipeUrlInputs';
import ConditionForm from './components/ConditionForm';
import GenerateButton from './components/GenerateButton';
import ShoppingList from './components/ShoppingList';
import { generateShoppingList } from './api/generateShoppingList';
import './App.css';

const initialRecipes = WEEKDAYS.reduce((acc, { key }) => {
  acc[key] = { name: '', url: '' };
  return acc;
}, {});

const initialConditions = {
  people: '',
  budget: '',
  dislikes: '',
  stock: '',
};

function App() {
  const [recipes, setRecipes] = useState(initialRecipes);
  const [conditions, setConditions] = useState(initialConditions);
  const [shoppingList, setShoppingList] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRecipeChange = (day, field, value) => {
    setRecipes((prev) => ({ ...prev, [day]: { ...prev[day], [field]: value } }));
  };

  const handleConditionChange = (field, value) => {
    setConditions((prev) => ({ ...prev, [field]: value }));
  };

  const handleGenerate = async () => {
    const recipeNames = WEEKDAYS.map(({ key }) => recipes[key].name.trim()).filter(Boolean);

    if (recipeNames.length === 0) {
      setError('レシピ名を1つ以上入力してください。');
      return;
    }

    setLoading(true);
    setError('');
    setShoppingList(null);

    try {
      const result = await generateShoppingList({
        recipeNames,
        people: conditions.people,
        budget: conditions.budget,
        dislikes: conditions.dislikes,
        stock: conditions.stock,
      });
      setShoppingList(result);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <h1 className="app-title">週間献立&買い物リスト</h1>
      <RecipeUrlInputs recipes={recipes} onChange={handleRecipeChange} />
      <ConditionForm conditions={conditions} onChange={handleConditionChange} />
      <GenerateButton onClick={handleGenerate} loading={loading} />
      {error && <p className="error-message">{error}</p>}
      {shoppingList && <ShoppingList list={shoppingList} />}
    </>
  );
}

export default App;
