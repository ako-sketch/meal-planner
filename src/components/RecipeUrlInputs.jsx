import { WEEKDAYS } from '../constants';
import './RecipeUrlInputs.css';

export default function RecipeUrlInputs({ recipes, onChange }) {
  return (
    <section className="card">
      <h2 className="card-title">レシピ（月〜日）</h2>
      <div className="recipe-list">
        {WEEKDAYS.map(({ key, label }) => (
          <div className="recipe-block" key={key}>
            <div className="recipe-day-label">{label}</div>
            <input
              id={`recipe-name-${key}`}
              className="recipe-input"
              type="text"
              placeholder="レシピ名を入力（例：鶏むね肉の照り焼き）"
              value={recipes[key].name}
              onChange={(e) => onChange(key, 'name', e.target.value)}
            />
            <input
              id={`recipe-url-${key}`}
              className="recipe-input"
              type="url"
              inputMode="url"
              placeholder="クックパッドのURL（任意）"
              value={recipes[key].url}
              onChange={(e) => onChange(key, 'url', e.target.value)}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
