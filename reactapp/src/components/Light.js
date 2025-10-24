import React, { useState } from 'react'

function Light() {
    let [onoff, setonoff] = useState(false)
  return (
    <>
        <center>
            <div style={onoff ? {backgroundColor : "black"} : {backgroundColor : "white"}}>
                {onoff ? <h2>Good Night Sweet Dreams</h2> : <h3>Good Morning Have a Nice Day</h3>}
                {onoff ? <img src='/off.jpg'/> : <img src='/on.jpg'/>}
            </div>
        <button onClick={()=>{
            setonoff(!onoff)
        }}>CLICK</button>
        </center>
    </>
    
  )
}
export default Light