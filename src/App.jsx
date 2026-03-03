import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h2>Food Time!</h2>
      <h4>Click the button below to generate a random meal to eat!</h4>
      <button>🍔 Meal 🍕</button>
    </>
  )
}

export default App
