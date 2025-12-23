import React, { useState } from "react";
const App = () => {
  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [task, setTask] = useState([])


  const submitHandler = (e) => {
    e.preventDefault();
    const copyTask = [...task];
    copyTask.push({title, details})
    setTask(copyTask)
    console.log(copyTask)

    console.log(title, details);
    setTitle('')
    setDetails('')
  };

    const deleteTask = (idx) => {
    const deleteArr = [...task]
    deleteArr.splice(idx, 1)
    setTask(deleteArr)
  }

  return (
    <div className="h-screen w-full lg:flex bg-black text-white ">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="gap-4 flex flex-col items-start p-10"
      >
        <h1> Add Notes</h1>
        <input
          type="text"
          placeholder="Enter Notes Heading"
          className="px-5 w-full font-medium py-2 border-2 outline-none rounded"
          value={title}
          onChange={(e)=> {
            setTitle(e.target.value)
          }}
        />
        <textarea
          type="text"
          placeholder="Write Details"
          className="flex items-start px-5 w-full outline-none border-2 rounded"
          value={details}
          onChange={(e)=> {
            setDetails(e.target.value)
          }}
        />
        <button className="bg-white w-full text-black rounded py-1 px-4">
          {" "}
          Add Note{" "}
        </button>
      </form>
      <div className="lg:w-1/2 lg:border-l-2 p-10">
        <h1>Your Notes </h1>
        <div className="flex flex-wrap gap-4 mt-3 overflow-auto">
          {task.map(function(elem, idx){
            return <div key={idx} className="bg-cover text-black h-52 w-40 p-4 rounded-xl bg-[url('https://imgs.search.brave.com/b9nc5BMwJ963hopkarex8iyCPZDL5oVweOdhvT2icjI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMjQv/NTg0LzQ2Mi9zbWFs/bC9ibGFuay1zcGFj/ZS13aGl0ZS1zdGlj/a3ktbm90ZS1wbmcu/cG5n')]">
              <h3 className="leading-tight my-3 text-xl font-bold">{elem.title}</h3>
              <p className="leading-tight mt-4 font-medium text-gray-500">{elem.details}</p>
              <button onClick={() => {
                deleteTask(idx)
              }} className="rounded-2xl bg-red-200"> Delete </button>
            </div>
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
