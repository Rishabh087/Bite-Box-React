import React, { lazy, Suspense, useContext, useState } from 'react';
import ReactDOM from 'react-dom/client';
import Title from './components/Title.js';
import Header from './components/Header.js';
import restaurantList from './components/constants.js';
import Body from './components/Body.js';
import Footer from './components/Fotter.js';
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import About from './components/About.js';
import Contact from './components/Contact.js';
import Error from './components/Error.js';
import Restaurantmenu from './components/Restaurantmenu.js';
import Profile from './components/Profile.js';
import Cart from './components/Cart.js';
import { Shimmer } from './components/Shimmer.js';
import '../index.css'
import Usercontext from './util/Usercontext.js';
import { Provider } from 'react-redux';
import store from './util/store.js';
import FoodItem from './components/FoodItem.js';
const Instamart = lazy(() => import("./components/Instamart.js"));
const Applayout = () => {
  const [user, setUser] = useState({
    name: "Rishabh Pandey",
    email: "rishabhpandey151220012@gmail.com"
  });
  console.log(user);
  return (
    <Provider store={store}>
      <Usercontext.Provider value={{
        user: user,
        setUser: setUser,
      }}>
        <Header />
        <Outlet />
        <Footer />
      </Usercontext.Provider>
    </Provider>
  )
}
const appRouter = createBrowserRouter([

  {
    path: "/",
    element: <Applayout />,
    errorElement: <Error />,
    children: [

      {
        path: "/",
        element: <Body />
      },
      {
        path: "/about",
        element: <About />,
        children: [{
          path: "profile", 
          element: <Profile />

        }]
      },
      {
        path: "/contact",
        element: <Contact />,

      }
      , {

        path: "/restaurant/:resId",
        element: <Restaurantmenu />

      }, {
        path: "/cart",
        element: <Cart />
      }, {

        path: "/instamart",
        element: <Suspense fallback={<Shimmer />}><Instamart /></Suspense>

      }
    ]
  },

])
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={appRouter} />); 