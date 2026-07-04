import React, { useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");

  //  Task Array
  const [task, setTask] = useState([]);

  // submit function

  const submitHandler = (e) => {
    e.preventDefault();
    setTask([...task, { title, details }]);

    setTitle("");
    setDetails("");
  };


  // delete function 

  const deleteHandler = (idx) => {
    const copyTask = [...task];
    copyTask.splice(idx, 1);
    setTask(copyTask);
  };




  return (
    <div className="h-screen lg:flex bg-black text-white ">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex  gap-4  lg:w-1/2 items-start flex-col p-10  "
      >
        <h1 className="text-4xl font-bold">Add Notes</h1>

        {/* First Input For Heading */}
        <input
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
          type="text"
          placeholder="Enter Notes Heading"
          className="px-5 w-full py-2 font-medium border-2 outline-none rounded-xl"
        />

        {/* Detailed Input */}

        <textarea
          value={details}
          onChange={(e) => {
            setDetails(e.target.value);
          }}
          type="text"
          className="px-5 w-full  h-32 font-medium flex items-start flex-row py-2 border-2 outline-none rounded-xl"
          placeholder="Write detail here"
        />

        <button
          onClick={submitHandler}
          className="bg-white w-full font-medium outline-none  text-black px-5 py-2 rounded-xl active:scale-95 "
        >
          Add Notes
        </button>
      </form>
      <div className="   lg:w-1/2 lg:border-l-2  p-10">
        <h1 className="text-4xl font-bold">Recent Notes</h1>
        <div className="flex items-start justify-start   overflow-auto h-[90%] flex-wrap gap-5 mt-5">
          {task.map((e, idx) => {
            return (
              <div
                key={idx}
                className="h-52 flex flex-col items-start justify-between relative w-40 rounded-2xl pt-9 pb-4 px-4 text-black bg-cover bg-[url('https://imgs.search.brave.com/Sy8UrNAAls611Pvu8Qi3_FVBoZyXVIsAj5GPLUEsNik/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMzcv/MTUyLzY3Ny9zbWFs/bC9zdGlja3ktbm90/ZS1wYXBlci1iYWNr/Z3JvdW5kLWZyZWUt/cG5nLnBuZw')] "
              >
                <div>
                  <h3 className="leading-tight text-lg font-bold">{e.title}</h3>
                  <p className="text-gray-700 text-xs leading-tight font-semibold mt-4">
                    {e.details}
                  </p>
                </div>
                <button
                  onClick={() => {
                    deleteHandler(idx);
                  }}
                  className="w-full cursor-pointer active:scale bg-red-500 py-1 rounded font-bold text-xs text-white "
                >
                  Delete
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
