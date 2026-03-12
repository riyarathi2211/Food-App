 import { LOGO_URL } from "../utilities/constants";
 import { useState, useContext} from "react";
 import { Link } from "react-router-dom";
 import useOnlineStatus from "../utilities/useOnlineStatus";
 import UserContext from "../utilities/UserContext"
import { useSelector } from "react-redux";
 const Header = () =>{
    const [btnNameReact , setBtnNameReact] = useState("Login");

    const onlineStatus = useOnlineStatus();
    const {loggedInUser} = useContext(UserContext)

    const cartItems = useSelector((store)=> store.cart.items)
    return (
        <div className="flex justify-between bg-pink-100 sm:bg-yellow-50 lg:bg-green-100">
            <div className="logo-container">
                <img className="w-40 object-contain" src={LOGO_URL}/>
            </div>
            <div className="flex items-center">
                <ul className = "flex p-4 m-4">
                    <li className="px-4">Online Status:{onlineStatus? "yes":"no"}</li>
                    <li className="px-4"> 
                        <Link to ="/">Home</Link></li>
                    <li className="px-4">
                        <Link to ="/about">About Us</Link></li>
                    <li className="px-4">
                        <Link to = "/contact">Contact Us</Link></li>
                    <li className="px-4">
                        <Link to = "/grocery">Grocery</Link>
                    </li>
                    <li className="px-4 font-bold text-xl">
                        <Link to = "/cart">Cart{cartItems.length} items</Link></li>
                    <button className="px-4 py-2 bg-red-400 text-white rounded-lg hover:bg-red-500" 
                    onClick={() =>{
                    btnNameReact === "Login"? setBtnNameReact("Logout"):
                    setBtnNameReact("Login")
                    }}
                    >{btnNameReact}</button>
                     <li className="px-4 font-bold ">{loggedInUser}</li>
                </ul>
            </div>
        </div>
    )
};
export default Header;