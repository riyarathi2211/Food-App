import User from "./User";
import UserClass from "./UserClass";
import UserContext from "../utilities/UserContext";
const About = ()=>{
    return(
        <div>
            <h1>About</h1>
            <h2>This is Namaste React</h2>
            <div>
            loggedInUser
            <UserContext.Consumer>
                {({loggedInUser})=>{
                    <h1 className="text-xl font-bold">{loggedInUser}</h1>
                }}
            </UserContext.Consumer>
            </div>
            <User name = {"Riya"}/>
            <UserClass name = {"Riya rathi"}/>
        </div>
        
    )
}
export default About;