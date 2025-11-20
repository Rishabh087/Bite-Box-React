import { useState, useEffect } from "react";
import MOCK_MENU_DATA from "./mockMenuData.js";

const useGetMenu = (resId) => {
    const [restaurant, setRestaurant] = useState(null);

    useEffect(() => {
        if (resId) {
            getRestaurantInfo();
        }
    }, [resId]);

    function getRestaurantInfo() {
        const menuData = MOCK_MENU_DATA[resId];

        const timer = setTimeout(() => {
            setRestaurant(menuData || false);
        }, 500);

        return () => clearTimeout(timer);
    }

    return restaurant;
}

export default useGetMenu;