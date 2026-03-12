import RestrauntCard from "./RestrauntCard";
import resList from "../utilities/mockData";
import { useState ,useEffect } from "react";
 const useData = ()=>{
  const [listofRestaurants, setlistofRestaurants] = useState([]);
    const [filteredRestaurant , setfilteredRestaurant] = useState([]);
     useEffect(()=>{
        fetchData();

    },[])
 const fetchData = async () => {
  let data = await fetch(
    "https://api.allorigins.win/raw?url=" +
      encodeURIComponent(
        "https://www.swiggy.com/dapi/restaurants/list/v5?lat=21.99740&lng=79.00110&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
        // "https://www.swiggy.com/mapi/restaurants/list/v5?offset=0&is-seo-homepage-enabled=true&lat=21.99740&lng=79.00110&carousel=true&third_party_vendor=1"
      )
  );

  const json = await data.json();
  console.log(json);

  // find the card that actually has restaurants
  const cards = json?.data?.cards || [];
  let restaurants = [];

  for (let card of cards) {
    const resData = card?.card?.card?.gridElements?.infoWithStyle?.restaurants;
    if (resData) {
      restaurants = resData;
      break;
    }
  }

  setlistofRestaurants(restaurants);
  setfilteredRestaurant(restaurants);
  console.log("fetched")
};}
export default useData;