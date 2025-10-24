// import React from 'react'
// import {useSelector, useDispatch} from 'react-redux'
// import { increment,decrement, setCount } from '../Slices/counterSlice'


// function Button() {
//     const dispatch = useDispatch()
//     const count = useSelector((state)=>{
//         return state.counter.count
//     })
//   return (
//     <div>
//         <h1>Count: {count}</h1>
//         <button onClick={()=>{
//             dispatch(increment());
//         }}>increment</button>
//         <button onClick={()=>{
//             dispatch(decrement());
//         }}>decrement</button>
//         <button onClick={()=>{
//             dispatch(setCount(0))
//         }}>Reset</button>
//     </div>
//   )
// }

// export default Button

import React, { useEffect } from 'react'
import axios from 'axios';

function Button() {
    async function getData(){
        try{  // GET POST PUT PATCH DELETE
            let obj = {
                name: "rakesh",
                age: 19,
                region: "IN"
            }
            let response = await fetch("https://jsonplaceholder.typicode.com/users", {
                method: "POST" ,
                body: JSON.stringify(obj)
            }) 
            let data = await response.json()
            console.log(data);
        } catch(err){
            console.log(err);
        }
    }

    async function getwithaxios() {
        try {
            let obj = {
                name: "rakesh",
                age: 19,
                region: "IN"
            }
            let res = await axios.post("https://jsonplaceholder.typicode.com/users", obj)
            console.log(res.data);
            
        }catch(err){
            console.log(err);  

            
        }
    }
    useEffect(()=>{
        // getData()
        getwithaxios()
    }, [])

  return (
    <div>
        
    </div>
  )
}

export default Button