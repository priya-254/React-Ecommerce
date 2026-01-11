import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { context } from "./Store";



export default function Home() {

  const {addtoCart} = useContext(context)

  const {category_slug} = useParams();
  
  const [product, setproduct] = useState([]);
  const [category , setCategory] = useState([]);
  async function getproduct() {
    try {
      const response = await axios.get("https://dummyjson.com/products");
      setproduct(response.data.products);
    } catch (error) {
      setproduct(error);
    }
  }

  async function getCategoryBySlug(){
    try {
      const response = await axios.get("https://dummyjson.com/products/category/" + category_slug);
      setproduct(response.data.products);
    } catch (error) {
      setproduct(error);
    }
  }

  useEffect(() => {
  if (category_slug) {
   
    getCategoryBySlug();
  } else {
    
    getproduct();
  }
}, [category_slug]);


  async function getCategory(){
    try{
       const response = await axios.get("https://dummyjson.com/products/categories");
      setCategory(response.data);
    }
    catch{
       setCategory(error);
    }
  }

  useEffect(() => {
    getCategory();
  }, []);
 


  return (
    <div className="w-full">
      <div className="max-w-7xl mx-auto gap-5 flex">
       <div>
        <ul className="w-[280px] cursor-pointer text-center p-2 ">
          <Link to="/"><li className="mt-3 p-3 rounded-2xl bg-red-700 hover:bg-cyan-950 text-white ">All</li></Link>
          {
            category.map(
              (cat)=>{
                return(
                  <Link to={`/${cat.slug}`}><li  className="mt-3 p-3 rounded-2xl bg-green-700 hover:bg-cyan-950 text-white ">{cat.name}</li></Link>
                )
              }
            )
          }
        </ul>
       </div>
        <div className=" grid grid-cols-4 h-fit  p-5 gap-5">
          {product.map((data, index) => (
            <div className="shadow shadow-gray-700 text-center p-5">
              <Link to={`/productview/${data.id}`}>
                <img src={data.thumbnail} alt="" />
              </Link>

              <h3>{data.name}</h3>
              <h3>{data.title}</h3>
              <h3 className="font-bold">{data.rating}</h3>
              <button 
              onClick={()=>addtoCart(data.id)}
              className="bg-green-700 text-white p-5 cursor-pointer rounded-2xl">
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
