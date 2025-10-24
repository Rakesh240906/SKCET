import React, { Children, useContext } from 'react'
import { GlobalContext } from '../context/GlobalContext'

function Button() {
    // let {name,age} = useContext(GlobalContext)
    let context = useContext(GlobalContext)
    let {values, setvalues, list, setlist} = context
  return (
    <div>
        <input type='text'></input>
        <button onClick={(event)=>{
            setvalues(event.target.previousElementSibling.value)
            setlist([...list, event.target.previousElementSibling.value])
        }}>ADD</button>
        {list.map((itm)=>{
            return <ul>
              <li>{itm}</li>
            </ul>
        })}
    </div>
  )
}

export default Button
