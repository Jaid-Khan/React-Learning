import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Counter</h1>
      <h3>Value: {count}</h3>
      <button style={{margin:"10px"}} onClick={() => {
        if (count > 0) {
          setCount(count - 1)
        }
      }}>Decrement</button>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </>
  )
}

export default App
