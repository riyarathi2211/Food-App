import { useEffect,useState } from "react";
import { MENU_API } from "./constants";

const useRestaurantMenu = (resId) =>{
    const[resInfo, setresInfo] = useState(null);
    const [error, SetError] = useState(null)
    useEffect(() =>{
        if(!resId) return;
    const fetchData = async ()=>{
        try{
        const data =  await fetch(MENU_API(resId));
        if(!data.ok){
            throw new Error(`HTTP error!: ${data.status}`)
        }
        const json =  await data.json();
        setresInfo(json?.data);
        SetError(null)
    } catch (error){
        console.log("Failed to fetch menu:",error);
        SetError("Menu is currently unavailable")
    }
}
    fetchData();
    }, [resId]);

    return {resInfo,error};
};
export default useRestaurantMenu;