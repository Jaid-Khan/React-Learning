import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [typing, setTyping] = useState('')

  let handleTyping = (e) =>{
    setTyping(e.target.value);
  }

  return (
    <>
     <input type="text" placeholder='Type here..' value={typing} onChange={handleTyping}/>
     <p>Typing will shown here...  <br />{typing}</p>
    </>
  )
}

export default App
