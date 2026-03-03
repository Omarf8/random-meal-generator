import { useState } from 'react'
import './App.css'

function App() {
  const [meal, setMeal] = useState(null);

  const getMeal = () => {
    const newMeal = {
      name: "Tacos",
      image: "https://www.themealdb.com/images/media/meals/uvuyxu1503067369.jpg",
      instructions: "Put stuff in a shell and eat it."
    };
    
    setMeal(newMeal);
  };

  return (
    <div id="container">
      <h2>Food Time!</h2>
      <h4>Click the button below to generate a random meal to eat!</h4>
      <button onClick={getMeal}>🍔 Meal 🍕</button>

      {meal && (
        <div className="meal-result">
          <div className="row">
            <div className="left-column">
              {/* <h3>{meal.name}</h3>
              <img src={meal.image} alt={meal.name} style={{ width: '250px' }} />
              <p>{meal.instructions}</p> */}
            </div>
            <div className="right-column">

            </div>
          </div>
          <div className="row">
            
          </div>
        </div>
      )}
    </div>
  );
}

export default App;