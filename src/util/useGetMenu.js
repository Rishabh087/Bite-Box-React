import {  useState , useEffect } from "react";
import { MENU_API  } from "./contants.js";
import { jsx } from "react/jsx-runtime";
const useGetMenu = (resId) => {
const [restaurant , setRestaurant ] = useState(null);
    // do the api calling to get data 

    useEffect(() => { getRestaurantinfo() } , [] ) ;

async function getRestaurantinfo(){

    const data =  await fetch(MENU_API + resId);
    const json = await data.json() ;
    setRestaurant(json.data);
}  
useEffect(() => {
    console.log("Updated restaurant state:", restaurant);
  }, [restaurant]);
return restaurant ;
}

export default useGetMenu ;  