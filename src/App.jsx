import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './pages/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Blog from './pages/Blog';
import Category from './pages/Category';
import Contact from './pages/Contact';
import ProductView from './pages/ProductView';
import CartPage from './pages/CartPage';



export default function App() {
  const routers = createBrowserRouter([
    {
      path:"/",
      element:<Layout/>,
      children: [
        {
          path:"/:category_slug?",
          element:<Home/>
        },
        {
          path:"/productview/:id",
          element:<ProductView/>
        },
        {
          path:"/about",
          element:<About/>
        },
        {
          path:"/blog",
          element:<Blog/>
        },
        {
          path:"/category",
          element:<Category/>
        },
        {
          path:"/contact",
          element:<Contact/>
        },
        {
          path:"/cart",
          element:<CartPage/>
        }
      ]
    }
  ]);
  
  return (
    <RouterProvider router={routers} />
  )
}


