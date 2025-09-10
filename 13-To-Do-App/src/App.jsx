import { useState } from "react";
function App() {
  const [task, settask] = useState("");
  const [desc, setDesc] = useState("");
  const [mainTask, setMainTask] = useState([]);

  function handler(e) {
    e.preventDefault();
    setMainTask([...mainTask, { task, desc }]);
    settask("");
    setDesc("");
  }

  const deleteHandler = (i) => {
    let copyMainTask = [...mainTask];
    copyMainTask.splice(i, 1);
    setMainTask(copyMainTask);
  };

  let renderTask = <h2 className="font-semibold">No Task Available</h2>;

  if (mainTask.length > 0) {
    renderTask = mainTask.map((task, index) => {
      return (
        <li key={index} className="flex justify-between itmes-center mb-4">
          <div className="w-full">
            <h2 className="font-semibold text-lg ">{task.task}</h2>
            <p className="font-medium text-sm">{task.desc}</p>
          </div>
          <div>
            <button
              onClick={() => deleteHandler(index)}
              className="bg-red-400 px-4 py-2 rounded text-white font-semibold cursor-pointer"
            >
              Delete
            </button>
          </div>
        </li>
      );
    });
  }

  return (
    <>
      <div className="bg-black h-screen flex flex-col gap-4 px-4  justify-center items-center">
        <form onSubmit={handler} className="bg-gray-200 p-4 rounded-lg">
          <h1 className="text-lg text-center font-bold mb-4">Todo App</h1>
          <input
            value={task}
            onChange={(e) => settask(e.target.value)}
            required
            className="border-1 border-black rounded-lg px-4 py-2 mb-2"
            type="text"
            placeholder="Task here.."
          />
          <br />
          <input
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            required
            className="border-1 border-black rounded-lg px-4 py-2 mb-2"
            type="text"
            placeholder="Description here.."
          />
          <br />
          <div className="flex justify-center">
            <button className="bg-blue-500 text-white px-4 py-2 rounded-lg">
              Add
            </button>
          </div>
        </form>
        <div className="w-[90%] bg-white p-4 rounded-lg">
          <ul>{renderTask}</ul>
        </div>
      </div>
    </>
  );
}

export default App;
