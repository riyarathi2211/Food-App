import React ,{lazy,Suspense, useEffect, useState}from "react";
import ReactDOM from "react-dom/client";
import Header from "./Components/Header";
import Body from "./Components/Body";
import About from "./Components/About";
import Contact from "./Components/Contact";
import Error from "./Components/Error";
import RestaurantMenu from "./Components/RestaurantMenu";
import { createBrowserRouter , RouterProvider,Outlet } from "react-router-dom";
import Grocery from "./Components/Grocery";
import UserContext from "./utilities/UserContext";
import { Provider } from "react-redux";
import appStore from "./utilities/appStore";
import Cart from "./Components/Cart";
// import "./food.css";


// const styleCard  = {
//     backgroundColor:"#f0f0f0"

// }







// const RestrauntCard = (props)=>{
//     const {resdata} = props;
//     return (
//         <div className = "res-card"  style = {styleCard}>
//             <img  className = "res-logo"alt = "res-logo" src = "https://images.indianexpress.com/2024/12/Biryani-orders-on-Swiggy.jpg"/>
//             <h3>{resdata.info.name}</h3>
//             <h4>{resdata.info.cuisines.join(" ,")}</h4>
//             <h4>{resdata.info.avgRating}stars</h4>
//             <h4>{resdata.info.costForTwo/100} FOR TWO </h4>
//              <h4>{resdata.info.deliveryTime}minutes</h4>
//         </div>
//     )
// } 


 const AppLayout = () =>{
    
    const [userName, setUserName] = useState()
    useEffect(()=>{
    const data ={
    name : "Riya Rathi",
    };
    setUserName(data.name)
},[])


    return (
    <Provider store={appStore}>
    <UserContext.Provider value = {{loggedInUser: userName}}>  
    <div className="app">
        <Header/>
        <Outlet/>
    </div> 
    </UserContext.Provider>
    </Provider>
    );   
 }
 const AppRouter = createBrowserRouter([
    {
        path: "/",
        element :<AppLayout/>,
        children:[
   {
        path :"/about",
        element :<About />
    },
    {
        path:"/",
        element:<Body />
    },
    {
        path:"/contact",
        element: <Contact />
    },
    {
        path:"/grocery",
        element: <Suspense fallback = {<h1>Loading...  </h1>}><Grocery/></Suspense>
    },{
        path:"/restaurants/:resId",
        element:<RestaurantMenu />
    },
    {
        path : "/cart",
        element : <Cart/>,
    },

    ],
        errorElement :
        <Error />
    },
  
 ])
 const root = ReactDOM.createRoot(document.getElementById("root"));
 root.render(<RouterProvider  router = {AppRouter}/>)