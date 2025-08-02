import React, { useState } from "react";
import { SignIn } from "phosphor-react";
import { useNavigate } from "react-router-dom";

export const Login = () => {
  // State to track the values of each input
  const [passcode, setPasscode] = useState(["", "", "", "", "", ""]);
  const [incorrectPw, setIncorrectPw] = useState("");
  const navigate = useNavigate();

  const handleNumberClick = (num) => {
    // Find the first empty index and replace it with the clicked number
    const newPasscode = [...passcode];
    const emptyIndex = newPasscode.indexOf("");
    if (emptyIndex !== -1) {
      newPasscode[emptyIndex] = num;
      setPasscode(newPasscode); // Update state
    }
  };

  const handleSubmit = () => {
    if (passcode.join("") === "123456") {
      navigate("/home");
    } else {
      setPasscode(["", "", "", "", "", ""]);
      setIncorrectPw("Incorrect Password Hint: Our Anniversary");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-opacity-25 backdrop-blur-sm">
      <div className="text-center border-2 p-8 rounded-md bg-pink-100 min-h-[250px] w-80">
        <h1 className="mb-6 text-xl font-semibold">Enter Passcode</h1>

        <div className="h-10 mb-4 w">
          <p
            className={`text-red-500 transition-opacity duration-300 ${
              incorrectPw ? "visible" : "invisible"
            }`}
          >
            {incorrectPw}
          </p>
        </div>

        <div className="flex space-x-2 mb-4 justify-center">
          {passcode.map((value, index) => (
            <input
              key={index}
              className="border-2 w-8 h-8 rounded-full text-center text-lg"
              type="password"
              value={value} // Bind input to state value
              maxLength={1}
              readOnly // Make the inputs read-only so users can't type directly
            />
          ))}
        </div>

        {/* Number pad */}
        <div className="grid grid-cols-3 gap-2 justify-center items-center place-items-center">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
            <button
              key={num}
              className="border-none w-12 h-12 rounded-full text-2xl font-semibold bg-gray-600 text-white"
              onClick={() => handleNumberClick(num)}
            >
              {num}
            </button>
          ))}
          <div className="flex justify-center col-span-3 ">
            <button
              className="border-none w-12 h-12 rounded-full text-2xl font-semibold bg-gray-600 text-white"
              onClick={() => handleNumberClick(0)}
            >
              0
            </button>
          </div>
          <button
            className="flex justify-center items-center bg-pink-500 text-white w-12 h-12 rounded-full col-span-3 mt-4"
            onClick={handleSubmit}
          >
            <SignIn size={32} />
          </button>
        </div>
      </div>
    </div>
  );
};
