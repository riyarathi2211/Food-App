// // here we create user card by using class component
// import react from "react"
// class  UserClass extends React.Component{
//     constructor (props){
//         super(props)
//         this.state = {
//             count : 0
//         }
//         this.state = {
//             userInfo : {
//                 name : "Dummy",
//                 location : "Default",
//             },
//         }
//     }
//     async componentDidMount() {
//         const data = await fetch()
//         const json =  await data.json();
//         console.log(json);
//         this.setState({
//             userInfo :json,
//         })
//     }
//         render(){
//             const {name, location } = this.state.userInfo;
//             return(
                
//                 <div className="user-card ">
//         <h2>Name: {name}</h2> 
//         {/* <button onClick={()=>{
//             this.state({
//             count : this.state.count+1,
//             })
//         }}>Count Increase</button> */}
//         <h3>Location: {location}</h3>
//         <h4>
//             Contact : @RiyaRathi22
//         </h4>
//     </div>
//             )
//         }
// }
// export default UserClass;