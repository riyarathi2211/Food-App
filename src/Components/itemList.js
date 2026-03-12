import { useDispatch } from "react-redux";
import { addItem } from "../utilities/cartSlice";
import { CDN_URL } from "../utilities/constants";
const ItemList = ({items}) =>{
    const dispatch = useDispatch();
    const handleAddItem = (item)=>{
     dispatch(addItem(item))
    }
        return(
            <div>
                {items.map((item)=>{
                    const info = item.card.info;
                    return(
                    <div data-testid = "foodItems" key = {info.id} className="p-4 border-gray-200 border-b  flex justify-between">
                         

                    <div className="w-9/12 pr-4">
                        
                            <h3 className="font-semibold">{info.name}</h3>
                            <p className="text-sm font-medium">-Rs{info.price||info.defaultPrice}/100</p>
                        
                        <p className="text-xs text-gray-500 mt-1">{info.description}</p>
                    </div>
                      <div className="w-3/12 relative" > {
                        info.imageId&&(
                             <img src = {CDN_URL+ info.imageId } alt= {info.name}className="w-full"/>
                        )
                      }
                     
                      <button className="absolute bottom-2 left-1/2 -translate-x-1/2 px-3 py-1 text-sm bg-white shadow-lg rounded-md font-semibold text-green-600"
                      onClick={()=>handleAddItem(item)}>
                        Add +
                        </button>
                        </div>
                        
                        
                    
                    </div>
                    )
})}
            </div>
        )
}
export default ItemList;