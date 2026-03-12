import RestrauntCard ,{withPromotedLabel} from "./RestrauntCard";
import resList from "../utilities/mockData";
import { useState ,useEffect } from "react";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utilities/useOnlineStatus";
const Body = () =>{
    const [listofRestaurants, setlistofRestaurants] = useState([]);
    const [filteredRestaurant , setfilteredRestaurant] = useState([]);
     const[searchText,setsearchText] = useState("");
     const RestrauntCardPromoted = withPromotedLabel(RestrauntCard);
   
   


        const fetchData = async () => {
  let data = await fetch(
    "https://api.allorigins.win/raw?url=" +
      encodeURIComponent(
        

        "https://www.swiggy.com/dapi/restaurants/list/v5?lat=21.99740&lng=79.00110&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
        // "https://www.swiggy.com/mapi/restaurants/list/v5?offset=0&is-seo-homepage-enabled=true&lat=21.99740&lng=79.00110&carousel=true&third_party_vendor=1"
      )
  );

  const json = await data.json();
  console.log("FULL API ",json);
  let restaurants = [];

  // find the card that actually has restaurants
json?.data?.cards?.forEach((card) => {
      const resList =
        card?.card?.card?.gridElements?.infoWithStyle?.restaurants ||
        card?.card?.card?.restaurantGrid?.restaurants;

      if (resList && resList.length > 0) {
        restaurants = restaurants.concat(resList);
      }
    });
 
     console.log("FINAL RESTAURANTS:", restaurants.length)

  

  setlistofRestaurants(restaurants);
  setfilteredRestaurant(restaurants);
  console.log("fetched",listofRestaurants)
};
 useEffect(()=>{
        fetchData();

    },[])

const onlineStatus = useOnlineStatus();
 
if(onlineStatus == false)
  return(
  <h1>Looks like you're offline!! Please check your internet connection </h1>

  )
        

    
   
    if(!listofRestaurants||listofRestaurants.length === 0){
      return  <Shimmer/>;
    }


    return( 
        <div className="body">

            <div className="filter flex">
                <div className="search m-4 p-4">
                    <input data-testid = "searchInput" type="text" className="border border-solid border-black" value = {searchText}
                    onChange={(e) => {
                        setsearchText(e.target.value);
                    }}/>
                    <button className="px-4 py-2 bg-green-100 m-4 rounded-lg" 
                    onClick={()=>{
                        const filteredRestaurant = listofRestaurants.filter((res)=>res.info.name.toLowerCase().includes(searchText.toLowerCase()));

                     setfilteredRestaurant(filteredRestaurant);



                    }}>Search</button>
                </div>
                <div className="search m-4 p-4 flex item-center ">
                <button className="px-4 py-2 bg-gray-100 rounded-lg" onClick={()=>{
                    const filteredList = listofRestaurants.filter((restaurant) => restaurant.info.avgRating > 4);
                    setfilteredRestaurant(filteredList);
                    
                    }}> 
                    Top Rated restraunt
                </button>
                </div>
            </div>
            <div className="flex flex-wrap justify-center">
                {/* <RestrauntCard resData ={resList[0]}/> 
                <RestrauntCard resData ={resList[1]}/> 
                <RestrauntCard resData ={resList[2]}/> 
                <RestrauntCard resData ={resList[3]}/> 
                <RestrauntCard resData ={resList[4]}/> 
                <RestrauntCard resData ={resList[5]}/> 
                <RestrauntCard resData ={resList[6]}/>  */}
                 {/* <RestrauntCard resData ={resList[7]}/>  */}
                {/* <RestrauntCard resData ={resList[8]}/>   */}

                {filteredRestaurant.map((restaurant,index)=>( <Link  key= {`${restaurant.info.id}-${index} `} to = {"/restaurants/" + restaurant.info.id}>
                {restaurant.info.promoted ? (<RestrauntCardPromoted resData = {restaurant}/>):(
                
                <RestrauntCard  resData= {restaurant}/>)}
                </Link>))}
                
             </div>
        </div>
    );
  }
                

export default Body;