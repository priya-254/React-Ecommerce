import axios from 'axios'
import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { context } from "./Store";

export default function ProductView() {
  const {addtoCart} = useContext(context)

    const {id} = useParams()
    const [productId , setProductId] = useState({})
   async function getproductByID(){
        try{
            const response =await axios.get("https://dummyjson.com/products/" + id)
            setProductId(response.data)
        }
        catch(error){
            setProductId(error)
        }
    }

    useEffect(
        ()=>{
            getproductByID()
        },[id]
    )


  return (
    <div className='max-w-7xl mx-auto'>
        <div className="max-w-6xl mx-auto px-6 py-12">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
    
    {/* Product Image */}
    <div className="flex justify-center items-center bg-gray-100 rounded-lg p-6">
      <img 
        src={productId.thumbnail}
        alt={productId.title} 
        className="rounded-lg max-h-[400px] object-contain"
      />
    </div>

    {/* Product Info */}
    <div className="flex flex-col justify-between">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          {productId.title} 
        </h1>
        <p className="text-gray-600 text-sm mb-4">
          Brand: <span className="font-semibold text-gray-800">{productId.brand}</span> | 
          SKU: <span className="font-semibold text-gray-800">{productId.sku}</span>
        </p>
        <p className="text-gray-700 leading-relaxed mb-6">
          {productId.description}
        </p>

        {/* Price Section */}
        <div className="mb-6">
          <span className="text-2xl font-bold text-green-700">$9.99</span>
          <span className="text-sm text-gray-500 line-through ml-3">$11.15</span>
          <span className="ml-2 text-sm text-red-500">10.48% OFF</span>
        </div>

        {/* Stock & Status */}
        <p className="text-sm text-gray-700 mb-2">
          Availability: <span className="text-green-600 font-semibold">In Stock</span> (99 left)
        </p>
        <p className="text-sm text-gray-700 mb-6">
          Minimum Order: <span className="font-semibold">48 pcs</span>
        </p>

        {/* CTA Buttons */}
        <div className="flex gap-4">
          <button 
              onClick={()=>addtoCart(productId.id)}
              className="bg-green-700 text-white p-5 cursor-pointer rounded-2xl">
                Add to Cart
              </button>
          <button className="border border-green-600 hover:bg-green-100 text-green-700 px-6 py-3 rounded-lg font-semibold">
            Buy Now
          </button>
        </div>
      </div>
    </div>
  </div>

  {/* Additional Info */}
  <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-10">
    <div className="bg-gray-50 rounded-lg p-6">
      <h2 className="text-xl font-semibold mb-4">Product Details</h2>
      <ul className="text-gray-700 text-sm space-y-2">
        <li>Category: Beauty</li>
        <li>Weight: 4g</li>
        <li>Dimensions: 15.14cm (W) × 13.08cm (H) × 22.99cm (D)</li>
        <li>Warranty: 1 week warranty</li>
        <li>Shipping: Ships in 3-5 business days</li>
        <li>Return Policy: No return policy</li>
      </ul>
    </div>

    <div className="bg-gray-50 rounded-lg p-6">
      <h2 className="text-xl font-semibold mb-4">Meta Information</h2>
      <ul className="text-gray-700 text-sm space-y-2">
        <li>Created: 30 Apr 2025</li>
        <li>Updated: 30 Apr 2025</li>
        <li>Barcode: 5784719087687</li>
        <li>
          QR Code: 
          <img 
            src="https://cdn.dummyjson.com/public/qr-code.png" 
            alt="QR Code" 
            className="w-16 h-16 mt-2"
          />
        </li>
      </ul>
    </div>
  </div>

  {/* Reviews Section */}
  <div className="mt-12">
    <h2 className="text-xl font-semibold mb-6">Customer Reviews</h2>
    <div className="space-y-6">
      
      <div className="border-b border-gray-200 pb-4">
        <p className="text-yellow-500">★★★☆☆</p>
        <p className="text-gray-700 mt-2">"Would not recommend!"</p>
        <p className="text-sm text-gray-500 mt-1">- Eleanor Collins</p>
      </div>

      <div className="border-b border-gray-200 pb-4">
        <p className="text-yellow-500">★★★★☆</p>
        <p className="text-gray-700 mt-2">"Very satisfied!"</p>
        <p className="text-sm text-gray-500 mt-1">- Lucas Gordon</p>
      </div>

      <div>
        <p className="text-yellow-500">★★★★★</p>
        <p className="text-gray-700 mt-2">"Highly impressed!"</p>
        <p className="text-sm text-gray-500 mt-1">- Eleanor Collins</p>
      </div>

    </div>
  </div>
</div>
    </div>
  )
}

