import { useState, useCallback, useEffect, useRef} from 'react'

function App() {
  const [length, setLength] = useState(8);
  const [numAllow, setnumAllow] = useState(false);
  const [charAllow, setcharAllow] = useState(false);
  const [password, setPassword] = useState("");

  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() =>{
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if(numAllow){
      str += "0123456789";
    }
    if(charAllow){
      str += "!@#$%^&*()?/";
    }

    for(let i= 1; i<=length; i++){
      let char = Math.floor(Math.random()* str.length + 1);
      pass += str.charAt(char);
    }
    setPassword(pass);


  },[length,numAllow,charAllow,setPassword])
  
  useEffect(()=>{
      passwordGenerator();
  }, [length,numAllow,charAllow,passwordGenerator])

  const copytoclip = () =>{
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 50);
    window.navigator.clipboard.writeText(password)
  }

  return (
    <>
    <h1 className="text-4xl font-bold text-center bg-black text-white p-4">
    Password Generator
    </h1>
    <div className='bg-black w-full h-screen flex flex-col gap-2'>
    <div className='w-full max-w-md mx-auto shadow-md rounded-2xl px-4 py-8 my-8 text-gray-300 bg-gray-600 '>
      <div className='flex shadow rounded-lg overflow-hidden mb-4'>
       <input
       type="text"
       value={password}
       className='outline-none w-full py-1 px-3 text-gray-700 bg-white'
       placeholder='Password'
       ref={passwordRef}
       />

       <button onClick={copytoclip}
       className="bg-blue-600 text-white px-4 py-2 rounded-r-lg text-sm font-medium hover:bg-blue-700 active:scale-95 transition-all" >copy</button>
      </div>
      <div className='flex text-sm gap-x-2'>
        <div className='flex items-center gap-x-1'>
        <input 
        type="range"
        min={6}
        max={50}
        value={length}
        className='cursor-pointer'
        onChange={(e)=>{
          setLength(e.target.value)
        }}
          />

          <label className='text-gray-300'>Length: {length}</label>
      </div>
      <div className="flex items-center gap-x-1">
        <input
          type="checkbox"
          defaultChecked={numAllow}
          id="numberInput"
          onChange={() => {
              setnumAllow((prev) => !prev);
          }}
      />
      <label htmlFor="numberInput">Numbers</label>
      </div>
      <div className="flex items-center gap-x-1">
          <input
              type="checkbox"
              defaultChecked={charAllow}
              id="characterInput"
              onChange={() => {
                  setcharAllow((prev) => !prev )
              }}
          />
          <label htmlFor="characterInput">Characters</label>
      </div>
      </div>
    </div>
    </div>
    </>
  )
}

export default App
