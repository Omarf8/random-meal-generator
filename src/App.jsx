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

    const videoId = mealData.strYoutube?.split("v=")[1]

    const newMeal = {
      name: mealData.strMeal,
      category: mealData.strCategory,
      area: mealData.strArea,
      image: mealData.strMealThumb,
      instructions: mealData.strInstructions,
      ingredients: ingredients,
      source: mealData.strSource,
      videoId: videoId
    };
    
    setMeal(newMeal);
  };

  return (
    <div id="container">
      <h2>Food Time!</h2>
      <h5>Click the button below to generate a random meal to eat!</h5>
      <button onClick={getMeal}>🍔 Meal 🍕</button>

      {meal && (
        <div className="meal-result">
          <div className="row">
            <div className="left-column">
              <img src={meal.image} alt={meal.name}/>
              <p><strong>Category:</strong> {meal.category}</p>
              <p><strong>Area:</strong> {meal.area}</p>
              <h5><strong>Ingredients:</strong></h5>
              <ul>
                {meal.ingredients.map((ingredient, index) => (
                    <li key={index}>{ingredient}</li>
                  ))}
              </ul>
            </div>
            <div className="right-column">
              <h5>{meal.name}</h5>
              <p>{meal.instructions}</p>
              <h4>Source found <a href={meal.source} target="_blank" rel="noopener noreferrer">HERE</a></h4>
            </div>
          </div>
          {meal.videoId && (
            <div className="video-row">
              <h5>Video Recipe</h5>
              <div className="video-wrapper">
                <iframe src={`https://www.youtube.com/embed/${meal.videoId}`}/>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;