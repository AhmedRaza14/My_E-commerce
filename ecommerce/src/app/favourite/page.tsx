"use client";

import { useState, useEffect } from "react";
import { FaHeart } from "react-icons/fa";

export default function Favourite() {
  const [favourites, setFavourites] = useState([]);

  // Load favorites from localStorage when the component mounts
  useEffect(() => {
    const storedFavourites = JSON.parse(localStorage.getItem("favourites")) || [];
    setFavourites(storedFavourites);
  }, []);

  // Remove a card from the favorites list
  const toggleFavourite = (id) => {
    const updatedFavourites = favourites.filter((card) => card.id !== id);
    setFavourites(updatedFavourites);
    localStorage.setItem("favourites", JSON.stringify(updatedFavourites));
  };

  return (
    <div className="p-4 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-green-500 text-center mb-8">Your Favourites</h1>
      {/* Grid Container */}
      {favourites.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {favourites.map((card) => (
            <div
              key={card.id}
              className="flex flex-col h-[480px] bg-white shadow-lg rounded-lg overflow-hidden"
            >
              {/* Image Section */}
              <div className="h-3/5 relative">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover"
                />
                {/* Favourite Icon */}
                <FaHeart
                  size={22}
                  className="h-10 w-10 p-2 rounded-full absolute bottom-2 right-2 cursor-pointer transition bg-green-500 text-pink-500"
                  onClick={() => toggleFavourite(card.id)}
                />
              </div>

              {/* Content Section */}
              <div className="h-2/5 p-4 flex flex-col justify-between">
                <div>
                  <h2 className="text-lg text-black font-semibold text-center mb-1">
                    {card.title}
                  </h2>
                  {card.updprice && card.discount ? (
                    <p className="text-gray-600 text-lg text-center mb-1">
                      <span className="px-2">
                        <del>{card.price}</del>
                        <sup className="text-black">{card.discount}</sup>
                      </span>

                      <span className="text-black font-semibold">
                        {card.updprice}
                      </span>
                    </p>
                  ) : (
                    <p className="text-gray-600 text-lg text-center mb-1">
                      {card.price}
                    </p>
                  )}
                  <p className="text-gray-600 text-sm text-left">
                    {card.description}
                  </p>
                </div>
                <button className="mt-4 bg-green-500 text-lg text-white px-4 py-2 rounded-md hover:bg-blue-600 transition">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 text-xl">No favourites yet!</p>
      )}
    </div>
  );
}
