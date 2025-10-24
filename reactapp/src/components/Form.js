//Uncontrolled Form

// import React, { useRef, useState } from 'react'

// function Form() {
//     let nameref = useRef();
//     // let [name, setname] = useState("")
//     let [list, setlist] = useState([])
//   return (
//     <div>
//         <form onSubmit={(event)=>{  
//             event.preventDefault() // to prevent reloading of page
//             // console.log(nameref.current.value);
//             // setname(nameref.current.value)
//             let inputvalue = nameref.current.value
//             setlist([...list, inputvalue])
//         }}>
//             <label for="Name">NAME : </label>
//             <input placeholder='Enter your name' type='text' id='Name' ref={nameref}/> <br/>
//             {/* <h1>{name}</h1> */}

//             <button onClick={()=>{
//                 console.log(nameref.current.value);
//             }}>Submit</button>
//             <ol>
//                 {list.map((itm)=>{
//                     return <li>{itm}</li>
//                 })}
//             </ol>
            
//         </form>
//     </div>
//   )
// }

// export default Form

//Controlled Form

import React, { useState } from 'react'

function Form() {
    // let [name, setname] = useState("")
    let [formdata, setfromdata] = useState({
        fullname : "",
        age : 15
    })
  return (
    <div>
        {/* <form onSubmit={(event)=>{
            event.preventDefault();
            console.log(name);
            
        }}>
            <input placeholder='Enter Name' onChange={(event)=>{
                setname(event.target.value)
            }}/>  <br/>
            <button>Submit</button>
        </form> */}
        <form onSubmit={(event)=>{
            event.preventDefault();
            console.log(formdata);
        }}>

            <input placeholder='Enter name' type='text' name='fullname' value={formdata.fullname} onChange={(event)=>{
                setfromdata({...formdata, fullname : event.target.value})
            }}/>
            <input placeholder='Enter age' type='number' name='age' value={formdata.age} onChange={(event)=>{
                setfromdata({...formdata, age : event.target.value})
            }}/>

            <button>SUBMIT</button>
        </form>
    </div>
  )
}

export default Form
