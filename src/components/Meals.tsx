import React from 'react';
import './Meals.css';

const MEALS = [
  { key: 'breakfast', name: 'Breakfast', price: 50 },
  { key: 'lunch', name: 'Lunch', price: 65 },
  { key: 'hightea', name: 'High Tea', price: 25 },
  { key: 'dinner', name: 'Dinner', price: 70 },
];

interface MealsProps {
  counts: { [key: string]: number };
  setCounts: React.Dispatch<React.SetStateAction<{ [key: string]: number }>>;
}

const Meals: React.FC<MealsProps> = ({ counts, setCounts }) => {
  // Get the number of people from the first selected meal, or 0
  const numPeople = Object.values(counts).find(v => v > 0) || 0;

  const handleCheckbox = (key: string) => {
    setCounts(prev => {
      const checked = (prev[key] || 0) > 0;
      // If checked, uncheck (set to 0); if unchecked, set to numPeople or 1
      return { ...prev, [key]: checked ? 0 : numPeople || 1 };
    });
  };

  const handleNumPeople = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.max(0, parseInt(e.target.value) || 0);
    setCounts(prev => {
      const updated: { [key: string]: number } = {};
      for (const meal of MEALS) {
        updated[meal.key] = prev[meal.key] > 0 ? value : 0;
      }
      return updated;
    });
  };

  const total = MEALS.reduce(
    (sum, meal) => sum + (counts[meal.key] || 0) * meal.price,
    0
  );

  return (
    <section className="meals-section">
      <h2 className="meals-header">Meals Selection</h2>
      <div className="meals-people-row">
        <label htmlFor="num-people" className="meals-people-label"><b>Number of People:</b></label>
        <input
          id="num-people"
          type="number"
          min={0}
          value={numPeople}
          onChange={handleNumPeople}
          className="meals-people-input"
        />
      </div>
      <div className="meals-checkbox-list">
        {MEALS.map(meal => (
          <div className="meals-checkbox-item" key={meal.key}>
            <label className="meals-checkbox-label" htmlFor={`meal-checkbox-${meal.key}`}>
              <input
                id={`meal-checkbox-${meal.key}`}
                type="checkbox"
                checked={!!counts[meal.key]}
                onChange={() => handleCheckbox(meal.key)}
              />
              <span className="meals-checkbox-name">{meal.name}</span>
            </label>
            <div className="meals-checkbox-price">${meal.price}</div>
          </div>
        ))}
      </div>
      <div className="meals-total-bar">Total Cost: <span>${total}</span></div>
    </section>
  );
};

export default Meals;
