import { Shimmer } from "./Shimmer.js";
import RestaurantCard from "./RestaurantCard.js";
import { useEffect, useState } from "react";
import { filterCard } from "../util/helper.js";
import useOnline from "../util/useOnline.js";
import { MOCK_RESTAURANT_LIST } from "../util/mockRestaurantList.js";

const Body = () => {

    const [searchText, setSearchText] = useState("");
    const [filterrestaurants, setFilterrestaurants] = useState([]);
    const [allrestaurant, setAllrestaurant] = useState([]);


    useEffect(() => {
        const timer = setTimeout(() => {

            const rawRestaurantList = MOCK_RESTAURANT_LIST.data.cards[0]?.card?.card?.gridElements?.infoWithStyle?.restaurants || [];

            const simplifiedList = rawRestaurantList.map(r => r.info);

            setAllrestaurant(simplifiedList);
            setFilterrestaurants(simplifiedList);
        }, 500);

        return () => clearTimeout(timer);
    }, []);

    const status = useOnline();
    if (!status) {
        return <h1>Something went wrong!!</h1>;
    }
    if (!allrestaurant) return null;
    if (filterrestaurants.length === 0) return <><h1>There is no match to your filter</h1></>

    return (allrestaurant?.length === 0) ? <Shimmer></Shimmer> : (
        <>

            <div className="bg-[#FF6B4D] mt-2 shadow-lg h-20 flex flex-row items-center justify-start px-8 w-screen">
                <input
                    type="text"
                    placeholder="Search"
                    className="h-10 my-0 rounded-lg w-60 pl-3 placeholder:text-gray-600 bg-white border border-gray-300"
                    value={searchText}
                    onChange={(e) => { setSearchText(e.target.value) }}
                />
                <button className="bg-[#00B26F] rounded-lg h-10 w-20 my-5 ml-2 text-white font-semibold hover:bg-green-600" onClick={() => {
                    const data = filterCard(allrestaurant, searchText);
                    setFilterrestaurants(data);
                }}
                >Search</button>
            </div>

            <div className="bg-orange-200 min-h-[80vh] w-screen">

                <div className="max-w-fit m-auto">


                    <div className='grid grid-cols-6 gap-2'>
                        {filterrestaurants
                            .map((restaurant) => {

                                return <RestaurantCard resData={restaurant} key={restaurant.id} />;
                            })}
                    </div>
                </div>
            </div>
        </>
    );
}
export default Body;