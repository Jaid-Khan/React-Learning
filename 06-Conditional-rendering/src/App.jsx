import { useState } from 'react'
import './App.css'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  return (
    <>
    <h1>
      {isLoggedIn ? "Welcome User" : "Please Login"}
      </h1>      
      <button onClick={()=> setIsLoggedIn(!isLoggedIn)}>
        {isLoggedIn ? "Logout" : "Login"}
      </button>
    </>
  )
}

export default App
