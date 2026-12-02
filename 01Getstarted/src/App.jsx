import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  //useState is a hook (imported)
  let [counter, setCounter] = useState(0);
  // let counter = 5;
  const addValue = () =>{
    if(counter === 20){
      return counter;
    }else{
      setCounter(counter + 1);
    }
  }
  const subtractValue = () =>{
    if(counter < 1){
      return counter;
    }else{
      setCounter(counter - 1);
    }
  }

  return (
    <>
      <h1>1st Project</h1>
      <p>Let's learn to build with React</p>
      <h2>Counter value: {counter}</h2>
      <button onClick={addValue}>Add value {counter}</button>
      <button onClick={subtractValue}>Subtract value {counter}</button>
    </>
  )
}

export default App
