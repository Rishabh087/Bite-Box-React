
import { Shimmer } from "./Shimmer.js";
import restaurantList from "./constants";
import RestaurantCard from "./RestaurantCard.js";
import  { useEffect, useState } from "react";
import { filterCard } from "../util/helper.js";
import useOnline from "../util/useOnline.js";

const Body = () =>{

const [searchText , setSearchText] = useState("") ;

const [filterrestaurants , setFilterrestaurants] = useState([]);

const [allrestaurant , setAllrestaurant] = useState([]) ;

useEffect(() => { getRestaurants()} , []) ;
async function getRestaurants(){
  const data =  await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=26.87560&lng=80.91150&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING");
  const json  = await data.json() ;
  setAllrestaurant(json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants) ;
  setFilterrestaurants(json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
}
// Conditional Rendering 
// if no data is there than we will upload shimmer upi 
// else the card and all 
//DO not render anything (called as Early return )

const status = useOnline() ;
if(!status){
 return <h1>tere net nahi chal rha hai hot spot le le kisi se </h1>;
}
if(!allrestaurant) return null ;
if(filterrestaurants.length === 0 ) return <><h1>There is no match to your filter</h1></>
    return (allrestaurant?.length === 0 ) ? <Shimmer></Shimmer> :  (
        <>
        <div className="bg-[#FF6B4D] my-2 shadow-lg h-20 flex ">
          <input type="text" placeholder="  Search" className="h-10 my-5 rounded-lg ml-3  placeholder:text-black bg-orange-100" value={searchText}
           onChange={ (e) => { setSearchText(e.target.value) }} >
          </input>
            <button className="bg-[#00B26F] rounded-lg h-10 w-20 my-5 ml-5" onClick = { () => {      
           const data =  filterCard(allrestaurant , searchText) ;
           setFilterrestaurants(data);
        }}
        >Search</button>
        </div>
        <div className='flex flex-wrap'>  
        {filterrestaurants
        .map((restaurant)=>{
        return <RestaurantCard resData={restaurant?.info} key={restaurant?.info.id} />;
        })}
        </div>     
        </>    
    );
}
export default Body ;