import { useSelector } from "react-redux";
import FoodItem from "./FoodItem";
import { clearCart } from "../util/cartSlices";
import { useDispatch } from "react-redux";

const Cart = () => {
  const cartItems = useSelector((store) => store.cart.items);
  const dispatch = useDispatch();
  const handleClearCart = () => {
  dispatch(clearCart());
  };
  return (
    <div className="min-h-screen pt-12 pb-12 bg-slate-800 text-white">
      <div className="text-center m-auto p-2 max-w-4xl">
        <h1 className="text-2xl font-bold text-white mb-6 inline-block px-8 pb-0">
          Your Order
        </h1>
        <div className="w-full m-auto bg-slate-800 rounded-xl shadow-2xl p-6 border-black">
          
          {cartItems?.length === 0 && (
            <div className="p-10 text-orange-200">
              <h1 className="text-2xl font-semibold mb-2">
                Your cart is empty.
              </h1>
              <p className="text-gray-400">
                Add delicious items to the cart to see them here! 😋
              </p>
            </div>
          )} 
          <FoodItem items={cartItems} isCart={true} />
          {cartItems?.length > 0 && (
            <div className="mt-6 pt-4">
              <button
                className="p-3 bg-red-600 text-white font-semibold rounded-xl shadow-xl hover:bg-red-700 transition-all duration-200"
                onClick={handleClearCart}
              >
                Clear Cart
              </button>
            </div>
          )}
          
        </div>
      </div>
    </div>
  );
};

export default Cart;