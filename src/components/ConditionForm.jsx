export default function ConditionForm({ conditions, onChange }) {
  return (
    <section className="card">
      <h2 className="card-title">条件</h2>

      <div className="field">
        <label htmlFor="people">人数</label>
        <input
          id="people"
          type="number"
          inputMode="numeric"
          min="1"
          placeholder="例：3"
          value={conditions.people}
          onChange={(e) => onChange('people', e.target.value)}
        />
        <span className="unit">人</span>
      </div>

      <div className="field">
        <label htmlFor="budget">予算</label>
        <input
          id="budget"
          type="number"
          inputMode="numeric"
          min="0"
          placeholder="例：5000"
          value={conditions.budget}
          onChange={(e) => onChange('budget', e.target.value)}
        />
        <span className="unit">円</span>
      </div>

      <div className="field field-textarea">
        <label htmlFor="dislikes">苦手な食材</label>
        <textarea
          id="dislikes"
          rows={2}
          placeholder="例：セロリ、パクチー"
          value={conditions.dislikes}
          onChange={(e) => onChange('dislikes', e.target.value)}
        />
      </div>

      <div className="field field-textarea">
        <label htmlFor="stock">冷蔵庫にある食材</label>
        <textarea
          id="stock"
          rows={2}
          placeholder="例：じゃがいも、にんじん"
          value={conditions.stock}
          onChange={(e) => onChange('stock', e.target.value)}
        />
      </div>
    </section>
  );
}
