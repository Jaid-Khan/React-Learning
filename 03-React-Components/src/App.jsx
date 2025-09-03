import { useState } from "react";
import "./App.css";
import Card from "./Components/Card";

function App() {

  return (
    <>
      <div className="flex flex-wrap gap-8 w-screen bg-[#0f0f0f] h-screen flex justify-center items-center">
        <Card />
      </div>
    </>
  );
}

export default App;
