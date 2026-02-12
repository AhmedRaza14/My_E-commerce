"use client"
import React from 'react'

const products = () => {

  // components/Cards.js


    const cardsData = [
      {
        id: 1,
        title: "Wireless Headphones",
        description: "Experience crystal clear sound with our wireless headphones. Great for music and calls.",
        image: "/images/pics1.jpg",
        price: "$300",
        favourite: false,
      },
      {
        id: 2,
        title: "Smart Watch",
        description: "Track your fitness and stay connected with our sleek and modern smart watch.",
        image: "/images/pics1.jpg",
        price: "$300",
        favourite: false,
      },
      {
        id: 3,
        title: "Gaming Mouse",
        description: "Enhance your gaming experience with our high-precision, customizable gaming mouse.",
        image: "/images/pics1.jpg",
        price: "$300",
        favourite: false,
    },
    {
        id: 4,
        title: "Bluetooth Speaker",
        description: "Enjoy powerful sound with our portable Bluetooth speaker. Perfect for any occasion.",
        image: "/images/speaker.jpg",
        price: "$300",
        favourite: false,
    },

    {
        id: 5,
        title: "Wireless Headphones",
        description: "Experience crystal clear sound with our wireless headphones. Great for music and calls.",
        image: "/images/pics1.jpg",
        price: "$300",
        favourite: false,
      },
      {
        id: 6,
        title: "Smart Watch",
        description: "Track your fitness and stay connected with our sleek and modern smart watch.",
        image: "/images/pics1.jpg",
        price: "$300",
        favourite: false,
      },
      {
        id: 7,
        title: "Gaming Mouse",
        description: "Enhance your gaming experience with our high-precision, customizable gaming mouse.",
        image: "/images/pics1.jpg",
        price: "$300",
        favourite: false,
    },
    {
        id: 8,
        title: "Bluetooth Speaker",
        description: "Enjoy powerful sound with our portable Bluetooth speaker. Perfect for any occasion.",
        image: "/images/speaker.jpg",
        price: "$300",
        favourite: false,
    },
    {
      id: 9,
      title: "Wireless Headphones",
      description: "Experience crystal clear sound with our wireless headphones. Great for music and calls.",
      image: "/images/pics1.jpg",
      price: "$300",
      favourite: false,
    },
    {
      id: 10,
      title: "Smart Watch",
      description: "Track your fitness and stay connected with our sleek and modern smart watch.",
      image: "/images/pics1.jpg",
      price: "$300",
      favourite: false,
    },
    {
      id: 11,
      title: "Gaming Mouse",
      description: "Enhance your gaming experience with our high-precision, customizable gaming mouse.",
      image: "/images/pics1.jpg",
      price: "$300",
      favourite: false,
  },
  {
      id: 12,
      title: "Bluetooth Speaker",
      description: "Enjoy powerful sound with our portable Bluetooth speaker. Perfect for any occasion.",
      image: "/images/speaker.jpg",
      price: "$300",
      favourite: false,
  },

  {
      id: 13,
      title: "Wireless Headphones",
      description: "Experience crystal clear sound with our wireless headphones. Great for music and calls.",
      image: "/images/pics1.jpg",
      price: "$300",
      favourite: false,
    },
    {
      id: 14,
      title: "Smart Watch",
      description: "Track your fitness and stay connected with our sleek and modern smart watch.",
      image: "/images/pics1.jpg",
      price: "$300",
      favourite: false,
    },
    {
      id: 15,
      title: "Gaming Mouse",
      description: "Enhance your gaming experience with our high-precision, customizable gaming mouse.",
      image: "/images/pics1.jpg",
      price: "$300",
      favourite: false,
  },
  {
      id: 16,
      title: "Bluetooth Speaker",
      description: "Enjoy powerful sound with our portable Bluetooth speaker. Perfect for any occasion.",
      image: "/images/speaker.jpg",
      price: "$300",
      favourite: false,
  },
];
  
    return (

        <div className="p-4 bg-gray-100 min-h-screen">
        <h1 className="text-5xl font-extrabold text-green-600 text-center mb-8">LATEST OFFERS</h1>
        {/* Grid Container */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      
          {cardsData.map((card) => (
            <>
   <div
              key={card.id}
              className="flex flex-col h-[480px] bg-white shadow-lg rounded-lg overflow-hidden"
            >
              {/* Image Section */}
              <div className="h-3/5">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover"
                  />
              </div>
              {/* Content Section */}
              <div className="h-2/5 p-4 flex flex-col justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-center mb-1">{card.title}</h2>
                  <p className="text-gray-600 text-lg text-center mb-1">{card.price}</p>
                  <p className="text-gray-600 text-sm text-left">{card.description}</p>
                </div>
                <button className="mt-4 bg-green-500 text-lg text-white px-4 py-2 rounded-md hover:bg-blue-600 transition">
                  Add to Cart
                </button>
              </div>






            </div>
</>

          ))}


        </div>
        <div className="flex bg-gray-100 justify-center">
        <button className="bg-green-500 text-white text-3xl mb-7 mt-4 px-2 py-1 rounded-xl hover:bg-blue-600 transition">
          LOAD MORE
        </button>
    </div>
        </div>
      



  )
}

export default products