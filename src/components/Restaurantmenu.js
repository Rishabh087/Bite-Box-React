import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { CDN_URL } from "../util/contants";
import useGetMenu from "../util/useGetMenu.js";
import RestaurantCategory from "./RestaurantCategory.js";
import { addItem, clearCart, removeItem } from "../util/cartSlices.js";
import { useDispatch } from "react-redux";

const Restaurantmenu = () => {

    const { resId } = useParams();
    const resData = useGetMenu(resId);
    const [showIndex, setShowIndex] = useState(null);
    const dispatch = useDispatch();
    if (!resData) return <h1 className="text-xl p-6">Loading restaurant data...</h1>;
    if (resData === false) return <h1 className="text-xl p-6">Menu not found for this restaurant ID.</h1>;
    const restaurantDetailsCard = resData?.data?.cards.find(
        c => c.card?.card?.info && c.card.card.info.name
    );
    if (!restaurantDetailsCard) return <h1 className="text-xl p-6">Error: Restaurant data structure missing.</h1>;
    const { name, cuisines, costForTwoMessage } = restaurantDetailsCard.card.card.info;
    const categories = resData?.data?.cards.filter(
        (c) => c.card?.card?.["@type"] === "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory"
    );
    if (categories.length === 0) return <h1 className="text-xl p-6">Menu categories not found.</h1>;
    return (
        <div className="text-center bg-slate-300">
            <div className="font-bold text-2xl">{name}</div>
            <p className="text-sm font-semibold">
                {cuisines?.join(", ")}  {costForTwoMessage}
            </p>
            {categories.map((category, index) => (
                <RestaurantCategory
                    key={category?.card?.card.title}
                    data={category?.card?.card}
                    showItems={index === showIndex}
                    setShowIndex={() => {
                        setShowIndex(index === showIndex ? null : index);
                    }}
                />
            ))}
        </div>
    );
};

export default Restaurantmenu;