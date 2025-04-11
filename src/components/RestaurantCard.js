
// import { CDN_URL } from "../../util/contants.js";

// const Card = (props) =>{
//     const {resData} = props ; 
//   const {
//     cloudinaryImageId,
//     name,
//     avgRating,
//     cuisines,
//     costForTwo,
//     deliveryTime,
//   } = resData;



//     return(
//     <div className="card-id">
//         <img
//         className="rounded-lg"
//         alt="res-logo"
//         //src={CDN_URL + cloudinaryImageId}
//       />
//       <h3 className="font-bold py-4 text-lg">{name}</h3>
//       <h4>{cuisines.join(", ")}</h4>
//       <h4>{avgRating} stars</h4>
//       <h4>{costForTwo}</h4>
//       <h4>{deliveryTime} </h4>
//       {/* <h4>User : {loggedInUser} </h4>  */}
//     </div>
//     )
// }
// export  default Card ;

import {  useContext } from "react";
import { CDN_URL } from "../util/contants.js";
import Usercontext from "../util/Usercontext.js";
import { Link } from "react-router-dom";

const RestaurantCard = ({resData}) => {
  const { id , cloudinaryImageId, name, avgRating, cuisines, costForTwo } = resData;
  const {user} = useContext(Usercontext);

  return (
    <Link to={`/restaurant/${id}`}>
    {/* <div className="h-[300px] w-[240px] bg-orange-100 shadow-lg m-2 rounded-lg"  > */}
    <div  className="h-[300px] w-[240px] bg-orange-100 shadow-lg m-2 rounded-lg 
    transition-all duration-300 ease-in-out transform 
    hover:scale-105" >
      <img
        className="rounded-lg h-[150px] w-[240px]"
        alt="res-logo"
        src={cloudinaryImageId ? CDN_URL + cloudinaryImageId : "fallback-image.jpg"} // ✅ Agar image na ho toh fallback
      />
      <h3 className="font-bold  text-lg">{name}</h3>
      {/* <h4>{cuisines.length > 0 ? cuisines.join(", ") : "No cuisines available"}</h4> */}
      <h4 className="text-sm text-black font-medium">{avgRating} Stars</h4>
      <h4 className="text-sm text-black font-medium">{costForTwo}</h4>
      <h4 className="text-sm text-black font-medium" >{cuisines.join(", ")}</h4>
      {/* <h4>{user.name}-{user.email}</h4> */}
    </div>
    </Link>
  );
};

export default RestaurantCard;
