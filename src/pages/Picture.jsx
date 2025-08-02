import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "phosphor-react";
import pic from "../image/pic.jpg";

const imagePaths = [pic, pic, pic, pic, pic, pic, pic, pic, pic];

export const Picture = () => {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen p-4">
      <p className="text-2xl font-bold text-pink-500 mb-4 text-center">
        Your Fav Picture as of now
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 place-items-center">
        {imagePaths.map((image, index) => (
          <img
            key={index}
            className="border-2 border-white h-52 w-52 object-cover rounded-lg shadow-md"
            src={image}
            alt={`Image ${index + 1}`}
          />
        ))}
      </div>
      <Link to="/home">
        <button className="flex justify-center items-center bg-pink-500 text-white w-12 h-12 rounded-full col-span-3 mt-4 cursor-pointer hover:bg-red-500 hover:text-white">
          <ArrowLeft size={32} />
        </button>
      </Link>
    </div>
  );
};
