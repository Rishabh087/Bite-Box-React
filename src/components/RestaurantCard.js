import { useContext } from "react";
import Usercontext from "../util/Usercontext.js";
import { Link } from "react-router-dom";
import { IMAGE_URLS } from "../util/image_urls.js";
const RestaurantCard = ({ resData }) => {
  const { id, name, avgRating, cuisines, costForTwo, mockImageIndex } = resData;
  const { user } = useContext(Usercontext);
  return (
    <Link to={`/restaurant/${id}`}>
      <div className="h-[320px] w-[240px] bg-orange-100 shadow-lg rounded-lg 
    transition-all duration-300 ease-in-out transform 
    hover:scale-105 p-2 flex flex-col justify-between" >
        <img
          className="rounded-lg h-[250px] w-full"
          alt={name}
          src={IMAGE_URLS[mockImageIndex]}
        />
        <div className="flex flex-col flex-grow">
          <h3 className="font-bold text-lg mt-2 mb-1 truncate">{name}</h3>
          <h4 className="text-sm text-black font-medium">{avgRating} Stars</h4>
          <h4 className="text-sm text-black font-medium">{costForTwo}</h4>

          <h4 className="text-sm text-black font-medium w-full whitespace-nowrap overflow-hidden text-ellipsis" >
            {cuisines.join(", ")}
          </h4>
        </div>
      </div>
    </Link>
  );
};

export default RestaurantCard;



