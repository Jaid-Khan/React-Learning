import React from "react";
import { useState } from "react";

function Form() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim() === "" || password.trim() === "") {
      setError("Please Enter Some Value");
      setSuccessMessage("");
    } else if (username.length < 6 || password.length < 6) {
      setError("Input must be at least 6 characters");
      setSuccessMessage("");
    } else {
      setError("");
      setSuccessMessage("Form Submitted SuccessFully");
      setUsername("");
      setPassword("");
    }
  };
  return (
    <div class="bg-black h-screen w-full flex justify-center items-center">
      <form
        onSubmit={handleSubmit}
        class="bg-gray-800 p-6 rounded-2xl shadow-lg w-80"
      >
        <h2 class="text-white text-2xl font-bold mb-4 text-center">
          Login Form
        </h2>

        <div class="mb-4">
          <label class="block text-gray-300 mb-1">Username</label>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            type="text"
            placeholder="Enter username"
            class="w-full p-2 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div class="mb-4">
          <label class="block text-gray-300 mb-1">Password</label>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Enter password"
            class="w-full p-2 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        {error && <p className="text-red-500">{error}</p>}
        {successMessage && <p className="text-green-500">{successMessage}</p>}

        <button
          type="submit"
          class="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-200"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default Form;
