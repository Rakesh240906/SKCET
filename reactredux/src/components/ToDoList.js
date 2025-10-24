// import React from 'react'
// import {useSelector, useDispatch} from 'react-redux'
// import { setTask } from '../Slices/counterSlice'

// function ToDoList() {
//     const dispatch = useDispatch()
//     const task = useSelector((state)=>{
//         return state.tasks.task
//     })
//   return (
//     <div>
//         <input type='text'></input>
//         <button onClick={(event)=>{
//             console.log(event.target.value);
//             dispatch(setTask(event.target.value))
//         }}>add</button>
//         {task.map((itm)=>{
//             <h1>itm</h1>
//         })}
//     </div>
//   )
// }

// export default ToDoList
import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { addTask} from '../Slices/counterSlice'

function ToDoList() {
  const [inputValue, setInputValue] = useState('')
  const dispatch = useDispatch()
  const tasks = useSelector((state) => state.tasks.taskList)

  const handleAdd = () => {
    if (inputValue.trim() === '') return
    dispatch(addTask(inputValue))
    setInputValue('')
  }

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>Redux To-Do List</h2>
      <input
        type='text'
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder='Enter a task'
      />
      <button onClick={handleAdd}>Add</button>

      <ul style={{ listStyle: 'none', padding: 0, marginTop: '20px' }}>
        {tasks.map((task, index) => (
          <li key={index} style={{ marginBottom: '10px' }}>
            {task}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default ToDoList
