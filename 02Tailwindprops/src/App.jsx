import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import "tailwindcss";
import Card from './componets/card'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <h1 className="bg-green-500 text-white p-4">
    Tailwind test
    </h1>
    <Card btnText = "visit here" text = "Hey there!"/><br/>
    <Card btnText = "Click me" text = "Today I learned props in React and with that's it , I completed the React foundation"/><br/>
    </>
  )
}

export default App
