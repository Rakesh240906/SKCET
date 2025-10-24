// Using Functional Component
import React, { useState } from 'react'

function Button(props) {   // also give props
  // var day = {
  //   weekday : "long",
  //   year : "numeric",
  //   month : "long",
  //   day : "numeric"
  // }
  // var date = new Date().toLocaleDateString("en-US",day);

  let [count, setcount] = useState(0);
  let [show,setshow] = useState(false);

  return (
    <center>
    <div>  
      {/* <h1>NAME : {props.name}</h1>
      <h2>USERNAME : {props.username}</h2>
      <h3>EMAIL : {props.email}</h3>
      <h4>ABOUT : {props.about}</h4> */}
      {/* <p>today is {date}</p> */}
      <h1>{count}</h1>
      <button onClick={()=>{
        setcount(count+1)
      }}>PLUS</button>
      <button onClick={()=>{
        if(count>0){
              setcount(count-1)
        }
      }}>MINUS</button>
          
              <div style={show ? {backgroundColor : "black"} : {backgroundColor : "white"}}>
              <img src='/logo512.png'/>
              {/* {show ? <h2>Hello World</h2> : null} */}
              
            </div>
            <button onClick={()=>{
                setshow(!show)
              }}>CLICK</button>
             
      </div> 
      </center>
    // {props.title} -> if props given
  )
}

export default Button



// Using Class Component

// import { Component } from "react";                 
// class Button extends Component{
//   render(){
//     return (
//         <div>{this.props.title} {this.props.name}</div>
//     )
//   }
// }

// export default Button 

