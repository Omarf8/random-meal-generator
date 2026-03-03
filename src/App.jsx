import { useState } from 'react'
import './App.css'

function App() {
  const [meal, setMeal] = useState(null);

  const getMeal = async () => {
    const response = await fetch("https://www.themealdb.com/api/json/v1/1/random.php")
    const data = await response.json()
    const mealData = data.meals[0]

    let ingredients = []
    for(let i = 1; i <= 20; i++) {
      let ingredient = mealData[`strIngredient${i}`]
      let measure = mealData[`strMeasure${i}`]

      if(ingredient && ingredient.trim() !== "") {
        ingredients.push(`${ingredient} - ${measure}`)
      }
    }

    const newMeal = {
      name: mealData.strMeal,
      category: mealData.strCategory,
      area: mealData.strArea,
      image: mealData.strMealThumb,
      instructions: mealData.strInsructions,
      ingredients: ingredients,
      video: mealData.strSource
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