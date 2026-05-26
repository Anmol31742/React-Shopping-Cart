import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { Package, MapPin, Zap } from "lucide-react";
import OrderConfirmation from "./OrderConfirmation";
import { Link } from "react-router-dom";

const Checkout = () => {
  const { cartTotal, clearCart, cart } = useCart();
  const [deliveryDetails, setDeliveryDetails] = useState({
    name: "",
    address: "",
    city: "",
    zip: "",
  });

  const [isConfirmed, setIsConfirmed] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDeliveryDetails((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    clearCart();
    setIsConfirmed(true);
  };

  if (isConfirmed)
    return <OrderConfirmation deliveryDetails={deliveryDetails} />;
  console.log(cart);
  return (
    <>
      <div className="container mx-auto px-4 md:px-8 pt-8">
        <h2 className="text-5xl font-extrabold mb-10 tracking-tight">
          Finalize Order
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 p-8 bg-gray-900 shadow-2xl rounded-2xl border border-gray-800">
            <h3 className="flex items-center space-x-2 border-b border-gray-700 pb-4 mb-6 text-3xl tracking-tight font-bold text-orange-400">
              <MapPin className="w-7 h-7 text-orange-500" />
              <span>Shipping Information</span>
            </h3>

            <form className="space-y-6" onSubmit={handleSubmit}>
              {Object.keys(deliveryDetails).map((key) => (
                <div key={key}>
                  <label
                    htmlFor={key}
                    className="block text-sm font-semibold
                  text-gray-300 capitalize mb-1"
                  >
                    {key === "zip" ? "Pin Code" : key}
                  </label>
                  <input
                    type={key === "zip" ? "number" : "text"}
                    onChange={handleChange}
                    required
                    id={key}
                    name={key}
                    value={deliveryDetails[key]}
                    className="block mt-1 w-full px-5 py-3 border border-gray-700 rounded-xl bg-gray-800 text-white placeholder-gray-500"
                  />
                </div>
              ))}

              <div className="pt-6">
                <button
                  type="submit"
                  className="w-full py-4 rounded-full bg-orange-600 text-white md:text-xl font-extrabold border-none shadow-lg shadow-orange-800/50
                  cursor-pointer hover:bg-orange-700 transition duration-300 flex items-center justify-center space-x-2 uppercase tracking-wider"
                >
                  <span>₹ Pay and Confirm Order (₹{cartTotal.toFixed(2)})</span>
                </button>
              </div>
            </form>
          </div>

          {/*Order Summary in Checkout */}
          <div className="lg:col-span-1 p-8 bg-gray-900 rounded-2xl shadow-md shadow-orange-900 border border-l-7 border-orange-900 sticky top-30 h-fit">
            <h3 className="flex items-center text-3xl font-bold text-white border-b mb-5 border-gray-700 pb-3 space-x-2">
              <Package className="w-6 h-6 text-orange-400" />
              <span>Summary</span>
            </h3>

            <div className="space-y-4 text-gray-400 ">
              {cart.map((item) => (
                <div key={item.id}
                  className="flex justify-between gap-3 text-base border-b border-gray-800 pb-4"
                >
                  <span className="text-gray-300">{item.name} (x{item.quantity})</span>
                  <span className="font-medium text-orange-300">
                    ₹{(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}

              <div className=" text-gray-400 space-y-4 pt-3">
                <div className="flex justify-between text-xl">
                  <span>SubTotal: </span>
                  <span className="font-semibold text-white">
                    ₹{cartTotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-xl">
                  <span>Shipping (Express) </span>
                  <span className="font-semibold text-green-400">Free</span>
                </div>
                <div className="flex justify-between pt-6 border-t border-gray-700">
                  <span className="text-2xl font-extrabold text-white">
                    Total Due:
                  </span>
                  <span className="text-3xl font-extrabold text-orange-400">
                    ₹{cartTotal.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Checkout;
