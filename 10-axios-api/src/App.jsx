import "./App.css";
import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [data, setData] = useState([]);
  async function getData() {
    let response = await axios.get("https://picsum.photos/v2/list");
    // console.log(response)
    // console.log(response.data)
    setData(response.data);
  }

  useEffect(() => {
    getData();
  }, []);

  return (
    <>
      <div className="bg-black min-h-screen">
        <div className="w-full p-8 flex flex-wrap gap-4 justify-center items-center">
          {/* <button onClick={getData}
            className="bg-emerald-500 px-6 py-4 text-xl font-semibold p-2 rounded-lg hover:bg-emerald-800 hover:text-white transition-all"
          >
            Click Me!
          </button> */}
          {data.map((item, index) => (
            <div
              key={index}
              className="bg-gray-400 p-2 mt-4 rounded"
            >
              <div>
                <img
                  className="h-40 w-40 object-cover"
                  src={item.download_url}
                  alt=""
                />
              </div>
              <h4 className="text-xs">Aurthur: {item.author}</h4>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
