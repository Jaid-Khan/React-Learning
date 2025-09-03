import { useState } from "react";
import "./App.css";

function App() {
  const [inputValue, setInputValue] = useState("");
  const [error, setError] = useState("");
  const[successMessage, setSuccessMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // stop page reload

    if (inputValue.trim() === "") {
      setError("Please Enter Some Value");
      setSuccessMessage("")
    } else if (inputValue.length < 6) {
      setError("Input must be at least 6 characters");
      setSuccessMessage("")
    } else {
      setError("");
      setSuccessMessage("Form Submitted SuccessFully")
      console.log("Form submitted:", inputValue);
      
    }
  };
  return (
    <div className="bg-black h-screen w-full flex justify-center items-center">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="bg-gray-600 text-white border-3 rounded-xl p-2 border-gray-800"
          placeholder="Type Here"
        />
        <br />
        {error && <p className="text-red-400 mt-2">{error}</p>}
        <button
          type="submit"
          className="bg-gray-600 text-white border-3 rounded-xl px-2 py-1 mt-2 border-gray-800"
        >
          Submit
        </button>
        {successMessage && <p className="text-green-400 mt-2">{successMessage}</p>}
      </form>
    </div>
  );
}

export default App;
