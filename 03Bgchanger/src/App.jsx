import { useState } from 'react'

function App() {
  const [colour, setColour] = useState("olive")
  return (
    <div className='w-full h-screen duration-100'
    style={{backgroundColor: colour}}>
      <div className='fixed flex flex-wrap justify-center bottom-20 inset-x-0 px-2'> 
        <div className='flex flex-wrap justify-center gap-3 shadow-lg bg-amber-50 px-4 py-2 rounded-2xl'>
          <button
          onClick={() => {setColour("red")}}
          className='outline-none py-1 px-3 rounded-full text-amber-50 shadow-2xl'
          style={{backgroundColor: "Red"}}>Red</button>

          <button
          onClick={() => {setColour("green")}} 
          className='outline-none py-1 px-3 rounded-full text-amber-50 shadow-2xl'
          style={{backgroundColor: "Green"}}>Green</button>

          <button
          onClick={() => {setColour("blue")}} 
          className='outline-none py-1 px-3 rounded-full text-amber-50 shadow-2xl'
          style={{backgroundColor: "Blue"}}>Blue</button>

          <button
          onClick={() => {setColour("black")}} 
          className='outline-none py-1 px-3 rounded-full text-amber-50 shadow-2xl'
          style={{backgroundColor: "Black"}}>Black</button>

          <button
          onClick={() => {setColour("pink")}}
          className='outline-none py-1 px-3 rounded-full  text-black shadow-2xl'
          style={{backgroundColor: "Pink"}}>Pink</button>

          <button
          onClick={() => {setColour("turquoise")}} 
          className='outline-none py-1 px-3 rounded-full  text-black shadow-2xl'
          style={{backgroundColor: "Turquoise"}}>Turquoise</button>

          <button
          onClick={() => {setColour("yellow")}} 
          className='outline-none py-1 px-3 rounded-full text-black shadow-2xl'
          style={{backgroundColor: "yellow"}}>Yellow</button>

          <button
          onClick={() => {setColour("lavender")}} 
          className='outline-none py-1 px-3 rounded-full text-black shadow-2xl'
          style={{backgroundColor: "Lavender"}}>Lavender</button>
        </div>
      </div>

    </div>
  )
}

export default App
