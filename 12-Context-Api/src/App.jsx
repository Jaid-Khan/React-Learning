import { useContext } from "react";
import { DataContext } from "./context/UserContext";
import "./App.css";
import Header from "./components/Header";
import Section from "./components/Section";
import Footer from "./components/Footer";

function App() {
  const data = useContext(DataContext); 
  console.log(data);

  return (
    <div className="bg-black text-white h-screen">
      <h1>This is App {data}</h1>
      <Header />
      <Section />
      <Footer />
    </div>
  );
}

export default App;
