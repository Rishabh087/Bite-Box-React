
import { useDispatch } from "react-redux";
import { addItem, removeItem } from "../util/cartSlices.js";
import { MENU_ITEM_URLS } from "../util/image_urls.js";
const randomMenuIndex = Math.floor(Math.random() * MENU_ITEM_URLS.length);
const genericMenuImage = MENU_ITEM_URLS[randomMenuIndex];
const FoodItem = ({ items, isCart }) => {
  const dispatch = useDispatch();

  const handleAddItem = (item) => {
    dispatch(addItem(item));
    const itemName = item?.card?.info?.name || "The item";
    alert(`✅ ${itemName} has been added to your cart!`);
  };
  const handleRemoveItem = (itemId) => {
    dispatch(removeItem(itemId));
  };
  return (
    <div>
      {items.map((item, index) => (
        <div
          key={item?.card?.info?.id + index}
          className="p-4 m-3 bg-gray-700 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 
                     text-left flex justify-between items-center"
        >
          <div className="w-8/12">
            <div className="py-2">
              <span className="text-orange-300 font-semibold">{item?.card?.info?.name}</span>
              <span className="text-gray-200">
                - ₹
                {(item?.card?.info?.price || item?.card?.info?.defaultPrice)
                  ? (item?.card?.info?.price || item?.card?.info?.defaultPrice) / 100
                  : 'N/A'}
              </span>
            </div>
            <p className="text-xs text-gray-400">{item?.card?.info?.description}</p>
          </div>

          <div className="w-4/12 p-1 flex flex-col items-center">

            <img
              src={genericMenuImage}
              className="w-[100px] h-[70px] object-cover rounded-lg mb-2"
              alt={item?.card?.info?.name || 'Food Item'}
            />

            <div className="w-full max-w-[100px] text-center">
              {isCart ? (
                <button
                  className="p-1 w-full bg-red-600 text-white font-bold rounded-lg shadow-md text-xs hover:bg-red-700"
                  onClick={() => handleRemoveItem(item.card.info.id)}
                >
                  REMOVE
                </button>
              ) : (
                <button
                  className="p-1 w-full bg-white text-green-600 font-bold rounded-lg shadow-md border border-gray-300 text-xs hover:bg-gray-100"
                  onClick={() => handleAddItem(item)}
                >
                  ADD +
                </button>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FoodItem;