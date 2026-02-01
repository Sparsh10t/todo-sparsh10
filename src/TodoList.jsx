import { useState, useEffect } from "react";
import { MdDeleteForever } from "react-icons/md";

export const TodoList = () => {
  const [inputvalue, setinputvalue] = useState("");
  const [task, settask] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(task));
  }, [task]);

  const setinputchange = (value) => {
    setinputvalue(value);
  };

  const handleformsubmit = (event) => {
    event.preventDefault(); //to prevent the default behaviour of form

    if (!inputvalue) return;

    if (task.includes(inputvalue)) {
      setinputvalue("");
      return;
    }
    settask((prev) => [...prev, inputvalue]);

    setinputvalue("");
  };

  const handledeleteclick = (value) => {
    const updatedTask = task.filter((curtask) => curtask !== value);
    settask(updatedTask);
  };

  const handleclearall = () => {
    settask([]);
    localStorage.removeItem("todos");

  };
  return (
    <>
      <section className=" flex justify-evenly">
        <div className="container max-w-3xl">
          <div>
            {" "}
            <h1 className="font-bold text-7xl text-center text-white m-5">
              TO-DO LIST
            </h1>
            <div className="newtask text-center">
              <form action="submit" onSubmit={handleformsubmit}>
                <input
                  className="input rounded p-2 outline-none bg-white w-xl my-5 mx-2 "
                  type="text"
                  placeholder="New Task"
                  value={inputvalue}
                  onChange={(event) => setinputchange(event.target.value)}
                />
                <button className="addbtn px-3 py-2 bg-blue-500 rounded">
                  ADD
                </button>
              </form>
            </div>
          </div>
          <div>
            <ul>
              {task.map((curtask, index) => {
                return (
                  <li className="tasklist flex justify-between" key={index}>
                    <div
                      className={`taskdetail text-white max-w-2xl w-full border-2 rounded p-2 my-5 border-gray-600 break-all overflow-hidden`}
                    >
                      {curtask}
                    </div>
                    <div>
                      <button
                        className="delbtn m-5 p-1 bg-red-500 rounded-lg"
                        onClick={() => handledeleteclick(curtask)}
                      >
                        <MdDeleteForever />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="text-center">
            <button
              onClick={handleclearall}
              className="clrbtn items-centercenter px-3 py-2 bg-red-500 rounded"
            >
              Clear All
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
