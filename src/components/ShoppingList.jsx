import { useState } from 'react';
import './ShoppingList.css';

export default function ShoppingList({ list }) {
  const categories = Object.keys(list);
  const [checked, setChecked] = useState({});

  const toggleChecked = (key) => {
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section className="card">
      <h2 className="card-title">買い物リスト</h2>
      {categories.map((category) => (
        <div className="shopping-category" key={category}>
          <h3 className="shopping-category-title">{category}</h3>
          {list[category].length === 0 ? (
            <p className="shopping-empty">なし</p>
          ) : (
            <ul className="shopping-items">
              {list[category].map((item, i) => {
                const key = `${category}-${i}`;
                return (
                  <li key={key} className={checked[key] ? 'checked' : ''}>
                    <label className="shopping-item-label">
                      <input
                        type="checkbox"
                        checked={!!checked[key]}
                        onChange={() => toggleChecked(key)}
                      />
                      <span>{item}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      ))}
    </section>
  );
}
