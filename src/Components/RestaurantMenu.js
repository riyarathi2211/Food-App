import { useState,useEffect } from "react";
import Shimmer from "./Shimmer";
import { useParams } from "react-router-dom";
// import { MENU_API } from "../utilities/constants";
import useRestaurantMenu from "../utilities/useRestaurantMenu";
import RestaurantCategory from "./RestaurantCategory";

const RestaurantMenu = () =>{
   const {resId } = useParams();
   const {resInfo , error} = useRestaurantMenu(resId);
    
  const [showindex, setShowIndex] = useState(null)
  console.log("resInfo:", resInfo);
    if(error){
      return <h1>{error}</h1>
    }

    if (!resInfo || !Array.isArray(resInfo.cards)) {
    return <Shimmer />;
  }
    // const{name,cuisines,costForTwoMessage} =
    //       resInfo?.cards[0]?.card?.card?.info;

    // const {itemCards} = resInfo.cards[2]?.groupedCard?.cardGroupMap?.REGULAR?.cards[1]?.card?.card;
    //  console.log(itemCards)
  
    const cards = resInfo.cards

    const restaurantInfoCard = resInfo.cards.find(
    (c) => c.card?.card?.info
  );
  const { name, cuisines = [], costForTwoMessage } =
    restaurantInfoCard?.card?.card?.info || {};

  // ✅ Find the REGULAR menu section
  const regularCards =
    resInfo.cards.find((c) => c?.groupedCard)?.groupedCard?.cardGroupMap?.REGULAR
      ?.cards || [];

  // ✅ Find the menu items (first category with itemCards)
    const categories = regularCards.filter(
    (c) =>
      c?.card?.card?.["@type"] ===
      "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory"
  );
    return (
        <div className="text-center">
            <h1 className="font-bold my-6 text-2xl">{name}</h1>
            <p className="font-bold text-lg">
                {cuisines.join(" ,")} - {costForTwoMessage  }
            </p>
          {categories.map((category,index) => (
            //cotrolled component
            <RestaurantCategory key = {category?.card?.card?.title} data = {category?.card?.card}
            showItems={index == showindex} 
            setShowIndex = {() => setShowIndex(showindex === index ? null :index)}/>
          ))} 
        </div>
    )
  }

export default RestaurantMenu;