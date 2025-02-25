import React from "react";
import Todolist from "./components/Todolist";
import { ToastContainer } from "react-toastify";
import linkedin from "/linkedin.svg";
const App = () => {
  return (
    <div>
      <ToastContainer />
      <div className=" text-white p-5">
        <h1 className="text-7xl text-black text-center poppins-bold mt-10">
          Plan!t📅
        </h1>

        <div className="flex items-center justify-center  mt-5">
          <img src={linkedin} alt="linkedin" className="w-6 h-6" />
          <p className="text-black text-sm poppins-light-italic">
            @Muhammad Khalid Hussain
          </p>
        </div>
      </div>
      <Todolist />
    </div>
  );
};

export default App;
