import { useEffect, useState } from "react";
import { notify, wrong, Reset } from "./toaster";

const Todolist = () => {
  const [text, setText] = useState([]);
  // Load tasks from local storage when the component mounts

  useEffect(() => {
    const storedTasks = localStorage.getItem("tasks");
    if (storedTasks) {
      setText(JSON.parse(storedTasks));
    }
  }, []);

  // Save tasks to local storage whenever text changes
  useEffect(() => {
    if (text.length > 0) {
      localStorage.setItem("tasks", JSON.stringify(text));
    }
  }, [text]);

  const onSubmit = (e) => {
    e.preventDefault();
    const inputValue = e.target.elements.text.value.trim();
    if (inputValue === "") return;
    setText([...text, inputValue]);
    e.target.elements.text.value = "";
    notify(); // Trigger the toast
  };

  const onRemove = (index) => {
   
    setText(text.filter((_, i) => i !== index)); // Remove selected task
    wrong(); // Trigger the toast
  };

  const reset = () => {
     if (text.length === 0) return;
    setText([]); // Clear all tasks
    Reset(); // Trigger the toast
  };

  return (
    <div className=" flex flex-col p-[20px] poppins-regular ">
      <div className="outline-none bg-white rounded-lg border-2 shadow-sm px-[50px] py-[20px]">
        {text.length === 0 ? (
          <p className="text-gray-500">No tasks yet</p>
        ) : (
          text.map((item, index) => (
            <div key={index} className="flex justify-between items-center mb-2">
              <div className="border flex shadow-sm bg-[#6ff1f0] text-[#0b3941] p-2 w-auto rounded-lg ">
                <p>
                  <span className="poppins-bold">Task {index + 1}:</span> {item}
                </p>
              </div>
              <button
                onClick={() => onRemove(index)}
                className="text-white bg-red-900 h-6 w-6 flex items-center justify-center border-none rounded-full"
              >
                ✖
              </button>
            </div>
          ))
        )}
      </div>
      <form onSubmit={onSubmit} className="flex mt-5 items-center gap-3">
        <div className="flex flex-col xl:w-[60%] w-[50%]">
          <label
            htmlFor="text"
            className="absolute z-10 mt-[-12px] px-3 mx-5 bg-white"
          >
            Text
          </label>
          <textarea
            id="text"
            name="text"
            placeholder="Write Something..."
            className="border-2 border-black p-[8px] h-[100px] relative rounded-md outline-none"
          />
        </div>
        <button
          type="submit"
          className="bg-[#11c5c9] text-white px-4 py-2 rounded-md"
        >
          Submit
        </button>
        <button
          type="button"
          className="bg-red-500 text-white px-4 py-2 rounded-md"
          onClick={reset}
        >
          Reset
        </button>
      </form>
    </div>
  );
};

export default Todolist;
