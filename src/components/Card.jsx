import { useState } from "react";
import Image from "./Image";

const Card = () => {
  const [inputValue, setInputValue] = useState("");
  const [numPhotos, setNumPhotos] = useState(0);

  const handleClick = () => {
    const num = parseInt(inputValue) || 0;
    setNumPhotos(num);
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="w-fit flex flex-col my-10 gap-10 shadow-xl bg-linear-to-br from-violet-600 via-purple-400 to-rose-300 p-8 rounded-xl">
        <div className="flex flex-col items-center bg-white/80 backdrop-blur-sm shadow-lg p-10 gap-4 rounded-lg">
          <p className="text-2xl font-bold text-gray-800">Photo Gallery</p>
          <p className="text-lg text-gray-700">Enter the number of photos:</p>

          <input
            type="number"
            className="border-2 border-gray-300 rounded-lg p-3 text-center text-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-300 focus:outline-none transition-all w-40"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Enter number"
            min="0"
          />

          <button
            onClick={handleClick}
            className="bg-linear-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:from-blue-600 hover:to-purple-700 transition-all shadow-md hover:shadow-lg active:scale-95"
          >
            Get Photos
          </button>
        </div>

        <Image numPhotos={numPhotos} />
      </div>
    </div>
  );
};

export default Card;