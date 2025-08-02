import React, { useState, useEffect } from 'react';
import { ChatCentered, Image, PlayCircle, Envelope } from 'phosphor-react';
import { Link } from 'react-router-dom'

export const Home = () => {
  const [timeTogether, setTimeTogether] = useState('');

  useEffect(() => {
    const startDate = new Date('2021-05-02'); // Change this to your actual anniversary date
    const today = new Date();
    
    const diffTime = Math.abs(today - startDate);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)); // Convert milliseconds to days
    const diffYears = Math.floor(diffDays / 365);
    const remainingDays = diffDays % 365;
    const diffMonths = Math.floor(remainingDays / 30);
    const diffRemainingDays = remainingDays % 30;

    setTimeTogether(`${diffYears} years, ${diffMonths} months, and ${diffRemainingDays} days`);
  }, []);

  return (
    <div className="flex flex-col items-center text-center">
      <div className="bg-white p-6 rounded-lg shadow-lg mt-10">
        <p className="text-lg font-semibold">How long we've been together:</p>
        <p className="text-2xl text-pink-500 font-bold mt-2">{timeTogether}</p>
        <p className='mt-2'>And counting ;&gt;</p>
      </div>

      <div className="mt-4">
        <p className="text-2xl font-bold text-red-700 animate-pulse mb-4">Follow step by step !!!</p>
            <div className="">
                <div className="flex text-center flex-row place-content-between">
                <div className="flex flex-col items-center text-center">
                    <p className='text-xl text-pink-500 font-bold'>Step 1</p>
                    <Link to = "/message"><button className="mt-2 text-pink-600 font-bold p-2 rounded-lg bg-white hover:bg-red-500 hover:text-white cursor-pointer">
                    <ChatCentered size={42} /> <link rel="stylesheet" href="" />
                    </button></Link>
                </div>
                <div className="flex flex-col items-center text-center">
                  <p className='text-xl text-pink-500 font-bold'>Step 2</p>
                    <Link to="/Picture">
                    <button className="mt-2 text-pink-600 font-bold p-2 rounded-lg bg-white hover:bg-red-500 hover:text-white cursor-pointer">
                    <Image size={42} />
                    </button></Link>
                </div>
                <div className="flex flex-col items-center text-center">
                    <p className='text-xl text-pink-500 font-bold'>Step 3</p>
                    <Link to="/Song"><button className="mt-2 text-pink-600 font-bold p-2 rounded-lg bg-white hover:bg-red-500 hover:text-white cursor-pointer">
                    <PlayCircle size={42} />
                    </button></Link>
                </div>
                </div>
                <p className='text-xl text-pink-500 font-bold  mt-4'>Step 4</p>
                <Link to="/lastMessage"><button className='mt-2 text-pink-600 font-bold p-2 rounded-lg bg-white hover:bg-red-500 hover:text-white cursor-pointer'><Envelope size={42} /></button></Link>
            </div>
        </div>

    </div>
  );
};
