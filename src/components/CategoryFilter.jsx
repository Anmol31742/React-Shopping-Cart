import React from "react";
import { Tag } from "lucide-react";
import { initialProducts } from "../data/product";

const availableCategories = [
  "All",
  ...new Set(initialProducts.map((p) => p.category)),
];

const CategoryFilter = ({ selectedCategory, setSelectedCategory }) => {
  return (
    <>
      <div className="flex flex-wrap gap-3 border-b border-gray-800 pb-5">
        <Tag className="w-5 h-5 text-orange-500 mt-2 mr-2 " />
        {availableCategories.map((category) => (
          <button
            key={category}
            onClick={()=> setSelectedCategory(category)}
            className={`px-4 py-2 text-sm border-none font-bold rounded-full transition duration-200
            ${selectedCategory === category ? "bg-orange-600 text-white" : "bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-orange-400"}`}
          >
            {category}
          </button>
        ))}
      </div>
    </>
  );
};

export default CategoryFilter;
