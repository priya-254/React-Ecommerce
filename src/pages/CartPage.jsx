import React, { useContext } from "react";
import { context } from "./Store";
import { FaMinus, FaPlus } from "react-icons/fa6";
import { ImTelegram } from "react-icons/im";

// CartPage.jsx (UI only, no logic)

export default function CartPage() {
  const { cart, qtyHandler ,removehandler } = useContext(context);

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-12">
      <div className="max-w-6xl mx-auto bg-white shadow-md rounded-2xl p-6 md:p-10">
        <h1 className="text-2xl md:text-3xl font-semibold mb-6">Your cart</h1>

        {cart.map((cart) => {
          return (
            <div className="grid grid-cols-1 md:grid-cols-3  gap-6">
              <div className="md:col-span-2 space-y-4">
                <div className="flex items-center gap-4 p-4 border rounded-lg hover:shadow-sm transition-shadow bg-gray-50">
                  <img
                    src={cart.thumbnail}
                    alt="Product"
                    className="w-24 h-24 object-cover rounded-md flex-shrink-0"
                  />

                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <h2 className="font-medium text-lg">{cart.title}</h2>
                      </div>

                      <div className="text-right">
                        <p className="text-lg font-semibold">{cart.price * cart.qty}</p>
                        <button 
                        onClick={()=>removehandler(cart.id)}
                          aria-label="Remove Product"
                          className="mt-2 text-sm text-red-600 hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center gap-3">
                      <div className="flex items-center mt-2">
                        <button
                          onClick={() => qtyHandler(cart.id, 0)}
                          className="p-2 bg-gray-200 rounded hover:bg-gray-300"
                        >
                          <FaMinus />
                        </button>
                        <span className="mx-3">
                          {cart.qty || "kuch nhi hai"}
                        </span>
                        <button
                          onClick={() => qtyHandler(cart.id, 1)}
                          className="p-2 bg-gray-200 rounded hover:bg-gray-300"
                        >
                          <FaPlus />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}


