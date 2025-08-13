//useCallback(fn,dependencies) is a react hook that lets you cache a 
// function definition between re-renders.

//useEffect(setup,dependencies) is a react hook that lets you
//synchronize a component with an external system.

//useRef() returns a mutable ref object whose current property
// is initialized to the passed argument(kisika reference lena hai)

import { useState, useCallback, useEffect, useRef } from 'react'



function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(true);
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState("")

  //useRef
  const passwrodRef=useRef(null)

  const passwordGen=useCallback(() => {
    let pass=""
    let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if (numberAllowed) str+="0123456789"
    if(charAllowed) str+="!@#$%^&*-_+=[]{}~`"

    for (let i = 0; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      
      pass+=str.charAt(char)
    }

    setPassword(pass)


  },[length,numberAllowed,charAllowed,setPassword])

  const copyPassword=useCallback(() => {
    
    window.navigator.clipboard.writeText(password)
    alert("Copied to Clipboard")
   
  },[password])

  useEffect(() => {
    passwordGen()
  },[length,numberAllowed,charAllowed,passwordGen])

  return (
    <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-700 text-orange-500">
    <h2 className="text-white text-center">
      Password Generator</h2>
      
      <div className="flex shadow  rounded-lg overflow-hidden mb-4">
        <input type="text"
        value={password}
        className="outline-none bg-gray-400 text-black w-full py-1 px-3"
        placeholder='password'
        readOnly
        ref={passwrodRef}/>

        <button 
        onClick={copyPassword}
        className="outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0 cursor-pointer">
          Copy
        </button>
      </div>

      <div className='flex text-sm gap-x-2'>
        <div className='flex items-center gap-x-1'>
          <input
          type="range"
          min={6}
          max={100}
          value={length}
          className='cursor-pointer'
          onChange={(e) => {setLength(e.target.value)}}/>

          <label>Length: {length}</label>
        </div>

        <div className='"flex items-center gap-x-1'>
          <input
            type="checkbox"
            defaultChecked={numberAllowed}
            id="numberInput"
            onChange={() => {
              setNumberAllowed((prev) => !prev)
            }}
            />
            <label htmlFor='numberInput'> Numbers</label>
        </div>

        <div className="flex items-center gap-x-1">
          <input
            type="checkbox"
            defaultChecked={charAllowed}
            id="characterInput"
            onChange={() => {
                setCharAllowed((prev) => !prev )
            }}
          />
            
          <label htmlFor="characterInput">Characters</label>
        
        </div>
      </div>
    </div>
  )
}

export default App