import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { initialProducts } from "../data/product";
import { ChevronLeft, Tag, Zap, ShoppingCart } from "lucide-react";

import { useCart } from "../context/CartContext";

const ProductDetail = () => {
  const { id } = useParams();
  const [singleProduct, setSingleProduct] = useState({});
  const {addToCart} = useCart()

  useEffect(() => {
    setSingleProduct(initialProducts.find((data) => data.id == id));
  }, [id]);

  return (
    <>
       <div className="px-2">
         <div className="container mx-auto md:px-6 bg-gray-900 rounded-2xl min-h-screen shadow-2xl my-7 p-6 md:p-9 border border-gray-800">
        <Link to={"/"}>
          <button className=" cursor-pointer flex items-center mb-12 text-gray-400
         hover:text-orange-400 transition duration-75 text-lg font-semibold">
            <ChevronLeft className="w-6 h-6 mr-1" />
            <span>Back to All Products</span>
          </button>
        </Link>

        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2 ">
          <div className="w-full ">
            <img
              src={singleProduct.image}
              alt={singleProduct.name}
              className="lg:max-w-90 h-90 object-cover rounded-2xl shadow-gray-950/50 border-4 border-gray-800"
            />
          </div>

          <div className="flex flex-col gap-2 ">
            <div>
              <h1 className="text-3xl font-extrabold text-white  leading-tight tracking-tight">
                {singleProduct.name}
              </h1>
            </div>
            <p className="text-3xl font-extrabold text-orange-400 mb-2">
              ₹{singleProduct.price?.toFixed(2)}
            </p>
            <h2 className="flex items-center space-x-2 text-gray-200 font-bold border-b mb-1 border-e-orange-900/50 pb-2">
              <Tag className="w-5 h-5 text-orange-500" />
              <span>Product Overview</span>
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-2">
              {singleProduct.description}
            </p>
            <ul className="p-2 mb-4 bg-gray-800 space-y-1 rounded-xl text-gray-300 border border-gray-700">
              <li className="flex items-center space-x-3 text-md">
                <Zap className="w-5 h-5 text-orange-500" />
                <span>High-Quality, Professional Grade Materials</span>
              </li>
              <li className="flex items-center space-x-3 text-md">
                <Zap className="w-5 h-5 text-orange-500" />
                <span>Comprehensive 1-Year Manufacturer Warranty</span>
              </li>
              <li className="flex items-center space-x-3 text-md">
                <Zap className="w-5 h-5 text-orange-500" />
                <span>Immidiate Shipping for In-Stock Items</span>
              </li>
            </ul>
            <button 
            onClick={() => addToCart(singleProduct)}
            className="w-full py-3 rounded-full bg-orange-600 text-white font-bold border-none shadow-lg shadow-orange-800/50
            cursor-pointer hover:bg-orange-700 transition duration-300 flex items-center justify-center space-x-2 uppercase tracking-wider">
            <ShoppingCart className="w-6 h-6"/>
            <span>Add to Cart</span>
            </button>

            <Link to={'/'} className="w-full py-3 border-2 rounded-full text-orange-400 font-bold shadow-orange-800/50
            cursor-pointer hover:bg-gray-800/50 transition duration-300 text-center space-x-2 uppercase tracking-wider">
              Keep Shoping
            </Link>
          </div>

        </div>
      </div>
       </div>
    </>
  );
};

export default ProductDetail;
