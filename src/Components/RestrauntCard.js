import { CDN_URL } from "../utilities/constants"; 
 
 const RestrauntCard = (props)=>{ 
    const {resData} = props;
    const {
        cloudinaryImageId,
        name,
        cuisines = [],
        avgRating,
        costForTwo
    } = resData?.info || {};
    return (
        
        <div data-testid = "resCard" className = "m-4 p-4 w-[250px] rounded-lg bg-gray-100 hover:bg-gray-200 h-auto flex flex-col "  >
            <img  className = "rounded-lg h-[150px] w-full object-cover"alt = "res-logo" src = {CDN_URL+ cloudinaryImageId}/>
           <div className="flex flex-col flex-grow">
            <h3 className="font-bold py-4 text-lg line-clamp-2">{name}</h3>
            <h4 className="text-sm text-gray-600 line-clamp-2">{cuisines.join(" ,")}</h4>
            <div className="mt-auto text-sm font-medium">
            <h4>{avgRating}stars ⭐</h4>
            <h4>{costForTwo} FOR TWO </h4>
            </div>
              {/* <h4>{resData.info.deliveryTime}minutes</h4>  */}
        </div>
        </div>
        
    )
} ;
 export const withPromotedLabel = (RestrauntCard) =>{
    return (props) =>{
        return(
            <div className="relative">
            
                <label className="absolute bg-black text-white m-2 p-2 rounded-lg">Promoted</label>
                 <RestrauntCard {...props}/>
            </div>
        )
    }
}
export default RestrauntCard