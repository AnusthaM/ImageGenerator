import { useState } from "react";
import Image from "./Image";

const Card = () => {
  const [inputValue, setInputValue] = useState(0);
  const [numPhotos, setNumPhotos] = useState(0);

  const handleClick = () => {
    setNumPhotos(inputValue);
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
        <div className="w-fit flex flex-col my-10 gap-10 shadow-xl bg-linear-to-br from-violet-600 via-purple-400 to-rose-300 p-8 rounded-xl">

        <div className="flex flex-col items-center bg-gray-200 shadow-lg p-10 gap-4 rounded-lg">
            <p className="text-xl font-bold">Photo Gallery</p>
            <p className="text-lg">Enter the number of photos:</p>

            <input
            type="number"
            className="border-2 border-black rounded-md p-2"
            value={inputValue}
            onChange={(e) => setInputValue(Number(e.target.value))}
            />

            <button
            onClick={handleClick}
            className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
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
