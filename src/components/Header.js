import Usercontext from "../util/Usercontext";
import {  useContext, useState } from "react";
import Title from "./Title";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
// import store from "../util/store";




// const islogedIn = () =>{
//     return false  ;
// }
const Header = () => { 
   
    const { user , setUser } = useContext(Usercontext) ;
 

    const [islogedIn , setIslogedIn] =  useState(true) ; 
    
    const cartItems = useSelector(store => store.cart.items)

    return (
        <div className="flex justify-between bg-[#FF6B4D] shadow-lg ">
        <Title></Title>
        <div className="nav-items">
           <ul className="flex py-10 ">
           <Link to="/"><li className="px-3">Home</li></Link>              
           <Link to="/about"><li className="px-3">About</li></Link>
           <Link to="/contact"><li className="px-3">Contact</li></Link>
           <Link to="/instamart"><li className="px-3">Instamart</li></Link>
           <Link to="/cart">
  <div className="flex items-center gap-2 px-3">
    <img
      width="34"
      height="34"
      src="https://img.icons8.com/color/48/shopping-cart--v1.png"
      alt="shopping-cart--v1"
    />
    <span className="text-sm font-semibold">{cartItems.length}</span>
  </div>
</Link>
        
           </ul>
           </div>
         {islogedIn ? 
         (<button className="pr-3" onClick={ () => setIslogedIn(false)}>Logout</button>) : 
         (<button className="pr-3" onClick={ () => setIslogedIn(true)}>Login</button>) 
         }
     
        </div>
    );
}

export default Header ; 