import FoodItem from "./FoodItem";
const RestaurantCategory = ({ data, setShowIndex, showItems }) => {
  const itemCards = data?.itemCards || [];
  const handleClick = () => {
    setShowIndex();
  };
  return (
    <div >
      <div className="w-[50%] mx-auto my-2 bg-slate-400 shadow-lg p-4 cursor-pointer text-black rounded-xl" onClick={handleClick}>
        <div className="flex justify-between">
          <span className="font-bold text-lg text-gray-800">
            {data.title} ({itemCards.length})
          </span>
          <span>{showItems ? "⬆️" : "⬇️"}</span>
        </div>
      </div>
      {showItems && (
        <div className="w-6/12 mx-auto overflow-hidden">
          <FoodItem items={itemCards} isCart={false} />
        </div>
      )}
    </div>
  );
};

export default RestaurantCategory;