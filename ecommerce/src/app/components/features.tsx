"use client"; // If using Next.js App Router
import Link from "next/link";
import React from "react";
import { FaMobileAlt, FaTshirt, FaShoppingBasket, FaLaptop, FaShoePrints,  FaCapsules,  FaGem, FaBlender, FaCar, FaClock } from "react-icons/fa";

const features = () => {
  // Array of category objects
  const categories = [
    { name: "Mobiles", icon: <FaMobileAlt size={24} /> },
    { name: "Clothing", icon: <FaTshirt size={24} /> },
    { name: "Grocery", icon: <FaShoppingBasket size={24} /> },
    { name: "Laptops", icon: <FaLaptop size={24} /> },
    { name: "Footwear", icon: <FaShoePrints size={24} /> },
    { name: "Medicines", icon: < FaCapsules size={24} /> },
    { name: "Jewellery", icon: < FaGem size={24} /> },
    { name: "Kitchen", icon: <FaBlender size={24} /> },
    { name: "Automotive", icon: <FaCar size={24} /> },
    { name: "Watches", icon: <FaClock size={24} /> },
  ];

  return (
    <div className="p-4 bg-white flex justify-center">
    <div className="w-full max-w-screen-lg px-[15px]">
      <h2 className="text-2xl font-bold text-black mb-4 text-center">Shop by Category</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {categories.map((category, index) => (
          <Link href={`/${category.name.toLowerCase()}`}><div
            key={index}
            className="flex flex-col items-center justify-center border p-4 rounded-lg shadow-md hover:bg-black cursor-pointer transition-all duration-200"
          >
            <div className="text-green-500 mb-2">{category.icon}</div>
            <p className="text-sm font-semibold text-green-700">{category.name}</p>
          </div></Link>
        ))}
      </div>
    </div>
  </div>
  
  
  );
};

export default features;
