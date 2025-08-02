import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "phosphor-react";

export const LastMessage = () => {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen p-4">
      <div className="max-w-lg w-full bg-white p-6 rounded-lg shadow-lg text-center">
        <p className="text-xl sm:text-2xl md:text-3xl text-pink-800">
          Bitch -Jasten
        </p>
      </div>
      <Link to="/home">
        <button className="flex justify-center items-center bg-pink-500 text-white w-12 h-12 rounded-full col-span-3 mt-4 cursor-pointer hover:bg-red-500 hover:text-white">
          <ArrowLeft size={32} />
        </button>
      </Link>
    </div>
  );
};
