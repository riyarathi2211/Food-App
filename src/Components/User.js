import { useDeferredValue, useEffect, useState } from "react";

const User = ({name}) =>{
    const [Count]= useState(0)
    useEffect (() =>{

    },[]);
    async function getUserInfo () {
        
    }


    return(<div className="user-card ">
        <h2>Name: {name}</h2>
        <h2>Count:{Count}</h2>
        <h3>Location: Dehradun</h3>
        <h4>
            Contact : @RiyaRathi22
        </h4>
    </div>
    )
};
export default User;