import "./App.css";
import Card from "./assets/Components/Card";
function App() {
  let shoeInfo={
    name:"Class Warfare",
    description:"The Anti-Patterns",
    number:"No. 4",
    year:2025,
    img: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=1400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8U2hvZXxlbnwwfHwwfHx8MA%3D%3D"
  }




  return (
    <>
    <div className="bg-[#0f0f0f] h-screen w-full text-white">
      <Card details={shoeInfo}/>
    </div>
    </>
  );
}

export default App;
