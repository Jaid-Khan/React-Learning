import { useState } from 'react'

function App() {
  let[bgColor,setBgColor] = useState("black")

  return (
    <>
    <div style={{backgroundColor:bgColor}} className='flex items-end p-16 h-screen w-full justify-center items-center'>
      <div className='inline-flex flex-wrap bg-white rounded-2xl px-8 py-4 gap-6 flex'>
        <button onClick={() => setBgColor("red")} className='bg-red-500 px-6 py-4 text-xl font-semibold p-2 rounded-lg hover:bg-red-600 hover:text-white'>Red</button>
        <button onClick={() => setBgColor("green")}  className='bg-green-500 px-6 py-4 text-xl font-semibold p-2 rounded-lg hover:bg-green-600 hover:text-white'>Green</button>
        <button onClick={() => setBgColor("yellow")}  className='bg-yellow-500 px-6 py-4 text-xl font-semibold p-2 rounded-lg hover:bg-yellow-600 hover:text-white'>Yellow</button>
        <button onClick={() => setBgColor("blue")}  className='bg-blue-500 px-6 py-4 text-xl font-semibold p-2 rounded-lg hover:bg-blue-600 hover:text-white'>Blue</button>
        <button onClick={() => setBgColor("pink")}  className='bg-pink-500 px-6 py-4 text-xl font-semibold p-2 rounded-lg hover:bg-pink-600 hover:text-white'>Pink</button>
        <button onClick={() => setBgColor("purple")}  className='bg-purple-500 px-6 py-4 text-xl font-semibold p-2 rounded-lg hover:bg-purple-600 hover:text-white'>Purple</button>
        <button onClick={() => setBgColor("skyblue")}  className='bg-sky-500 px-6 py-4 text-xl font-semibold p-2 rounded-lg hover:bg-sky-600 hover:text-white'>Sky Blue</button>
      </div>
    </div>
    </>
  )
}

export default App
