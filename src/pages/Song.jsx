import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'phosphor-react';

export const Song = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 ">
      <p className="text-2xl font-bold text-pink-500 mb-4">Our Theme Song</p>
      <div className="w-full max-w-lg aspect-video bg-white p-2 rounded-lg shadow-lg">
        <iframe
          className="w-full h-full rounded-lg shadow-md"
          src="https://www.youtube.com/embed/oIYWenB637c"
          title="Our Theme Song"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
      <Link to="/home"><button className="flex justify-center items-center bg-pink-500 text-white w-12 h-12 rounded-full col-span-3 mt-4 cursor-pointer hover:bg-red-500 hover:text-white"><ArrowLeft size={32} /></button></Link>
    </div>
  );
};
