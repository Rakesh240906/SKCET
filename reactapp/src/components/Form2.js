// import React, { useState } from 'react'

// function Form2() {
//     let [list,setlist] = useState({
//         name : "",
//         email : "",
//         userid : ""
//     })
//     let [data,setdata] = useState([])
//     let [err,seterr] = useState("")
//     let [suc,setsuc] = useState("")
//   return (
//     <center>
//     <div>
//         <form onSubmit={(event)=>{
//             event.preventDefault();
//             seterr("")
//             setsuc("")
//             let expected = list.email.split("@")[0];
//             if(list.userid!==expected){
//                 seterr("USERID and EMAIL are not matching")
//             }
//             else{
//                 setsuc("FORM SUBMITTED SUCCESSFULLY")
//                 setdata([...data, list])
//             }
//         }}> 
//             <h1>FEEDBACK FORM</h1>

//             <label>NAME : </label>
//             <input type='text' name='name' value={list.name} onChange={(event)=>{
//                 setlist({...list, name : event.target.value})
//             }} required/> <br/>

//             <label>EMAIL : </label>
//             <input type='email' name='email' value={list.email} onChange={(event)=>{
//                 setlist({...list, email : event.target.value})
//             }} required/><br/>

//             <label>USERID : </label>
//             <input type='text' name='userid' value={list.userid} onChange={(event)=>{
//                 setlist({...list, userid : event.target.value})
//             }} required/><br/>

//             <button id='btn'>SUBMIT</button>
//         </form>

//         <h5 className='err'>{err}</h5>
//         <h5 className='suc'>{suc}</h5>

//         {data.map((itm)=>{
//             return <div>
//                 {/* <ol> */}
//                     <li>{itm.name} : {itm.email} : {itm .userid}</li>
//                 {/* </ol> */}
//             </div>
//         })}
//     </div>
//     </center>
//   )
// }

// export default Form2

import React, { useState } from 'react'

function Form2() {
    let [formdata, setformdata] = useState({
        name : "",
        email : "",
        age : ""
    })
    let [data,setdata] = useState([])
    let [err,seterr] = useState({
        name : "",
        email : "",
        age : ""
    })

  return (
    <center>
    <div>
        <div className='back'>
            <form onSubmit={(event)=>{
                event.preventDefault();
                let values = {}
                if(formdata.name.length === 0){
                    values.name = "name cannot be empty"
                }
                if(formdata.email.length === 0){
                    values.email = "email cannot be empty"
                }
                if(formdata.age.length === 0){
                    values.age = "age cannot be empty"          
                }
                seterr(values)
                setdata([...data, formdata])
                setformdata({
                    name : "",
                    email : "",
                    age : ""
                })
                console.log(values);
            }}>
                <h1> LOGIN FORM </h1> <br />

                <label>NAME : </label>
                <input type='text' name='name' value={formdata.name} onChange={(event)=>{
                    setformdata({...formdata, name : event.target.value})
                }}/> <br />
                <h5>{err.name}</h5>  <br />

                <label>EMAIL : </label>
                <input type='email' name='email' value={formdata.email} onChange={(event)=>{
                    setformdata({...formdata, email : event.target.value})
                }}/> <br />
                <h5>{err.email}</h5> <br />

                <label>AGE : </label>
                <input type='number' name='age' value={formdata.age} onChange={(event)=>{
                    setformdata({...formdata, age : event.target.value})
                }}/> <br />
                <h5>{err.age}</h5> <br />

                <button>SUBMIT</button>

                {data.map((itm)=>{
                    console.log(itm);
                    
                })}

            </form>
        </div>
    </div>
    </center>
  )
}

export default Form2