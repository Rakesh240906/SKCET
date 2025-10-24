// // import logo from './logo.svg';
// import './App2.css';
// // import Form from './components/Form';
// import Form2 from './components/Form2';

// function App() {  // ()->parameters are known as PROPERTIES
//   // let arr = [{
//   //   name : "Rakesh",
//   //   age : 19
//   // },
//   // {
//   //   name : "Dhanush",
//   //   age : 20
//   // }
//   // ]
//   return (
//       <div>
//         {/* {arr.map((itm)=>{
//           return <div>
//               <h1>{itm.name}</h1>
//               <h1>{itm.age}</h1>
//             </div>
//         })} */}
//         {/* <Form /> */}
//         <Form2 />
//       </div>
//   );
// }

// export default App;



// import { Component } from "react";
// import Button from "./components/Button";
// import './App.css';
// import Light from "./components/Light";

// class App extends Component{
//   render(){
//     return (
//       <div>
//           {/* <Button name={"Rakesh"} username={"rakesh"} email={"rakesh@gmail.com"} about={"Nil"}/>
//           <Button name={"Dhanush"} username={"dhanush"} email={"dhanush@gmail.com"} about={"Nil"}/>
//           <Button name={"Sabari"} username={"sabari"} email={"sabari@gmail.com"} about={"Nil"}/>
//           <Button name={"Sathish"} username={"sathish"} email={"sathish@gmail.com"} about={"Nil"}/> */}
//           {/* <Button />
//           <Light /> */}
//       </div>
//     )
//   }
// }

// export default App;



//React Lifecycle Methods
// import { Component } from "react";
// import Child from "./components/Child";
// class App extends Component{

//   constructor(props){
//     super(props)
//     // this.state = {count : 0}
//     this.state = {show : false}
//     console.log("Constructor Called")
//   }

//   // componentDidMount(){
//   //   console.log("Component Mounted")
//   // }
//   // componentDidUpdate(prevProps, prevState){ //Automatically calls after any update on props or state
//   //   console.log("Something is Mounted");
//   //   console.log("Previous State : ", prevState.count);
//   //   console.log("Current State : ", this.state.count);
//   // }

//   // componentWillUnmount(){ 
//   //   console.log("Component Unmounted")
//   // }

//   render(){
//     return (
//       <div>
//           <h1>Hello World</h1>
//           {this.state.show ? <Child /> : null}
//           <button onClick={()=>{
//             if(this.state.show == true){
//               this.setState({show : false})
//             }else{
//               this.setState({show : true})
//             }
//           }}>UPDATE</button>

          
//       </div>
//     )
//   }
// }

// export default App;

// import React, { useEffect, useState } from 'react'

// function App() {
//   let [count,setcount] = useState(0);
//   useEffect(()=>{
//     console.log("Component mounted");
//     return ()=>{
//       console.log("Unmounted");
//     }
//   }, [count=10])
//   return (
//     <div>
//       <h1>Hello World {count}</h1>
//       <button onClick={()=>{
//         setcount(count+1)
//       }}>CLICK</button>
//     </div>
//   )
// }

// export default App


import React from 'react'

function App() {
  let numbers = {name : "Rakesh", age : 19}
  let newnumbers = {...numbers, age : 20, email : "rakesh@gmail.com"}
  console.log(numbers)
  console.log(newnumbers);
    
  return (
    <div>
      
    </div>
  )
}

export default App