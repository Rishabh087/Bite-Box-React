import { useEffect , useState} from "react";
import { useParams } from "react-router-dom";
import { CDN_URL } from "../util/contants";
import useGetMenu from "../util/useGetMenu.js";
import RestaurantCategory from "./RestaurantCategory.js";
import { addItem, clearCart, removeItem } from "../util/cartSlices.js";
import {useDispatch}  from "react-redux";


const Restaurantmenu = () =>{

const {resId} =  useParams() ;

const resData = useGetMenu(resId);

const [showIndex , setShowIndex] = useState(null);

const dispatch = useDispatch();

// const  handelAddItem  =  () => {
// dispatch(addItem("yeh bhe"))}
// const  handleEmptycart =  () =>{
// dispatch(clearCart()) ; }

if (!resData) return <h1 className="text-xl p-6">Loading restaurant data...</h1>;

  const {name,cuisines,costForTwoMessage} = resData?.cards[2]?.card?.card?.info;

  const categories = resData?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards.filter(
    (c) => c.card?.card?.["@type"] === "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory"
  );


  return (
    <div className="text-center">
    
      <h1 className="font-bold my-7 text-2xl">{name}</h1>
      <p className="text-lg font-bold">
        {cuisines?.join(", ")} - {costForTwoMessage}
      </p>
      {categories.map((category , index)=>(
        <RestaurantCategory
        key = {category?.card?.card.title}
        data = {category?.card?.card}
        showItems = {index === showIndex ? true : false }
        setShowIndex = {() => setShowIndex(index) }
        />
      ))}
      {/* <button className="bg-green-300 border-black rounded-sm" onClick={ () => handelAddItem()}>Add</button><br/>
      <button className="bg-green-300 border-black rounded-sm" onClick={() => handleEmptycart() }>Empty-Cart</button> */}
    </div>
  );
};

export default Restaurantmenu