// import { createSlice } from "@reduxjs/toolkit";

// let initialValues = {
//     count: 0
// }

// const counterSlice = createSlice({
//     name: 'counter',
//     initialState: initialValues,
//     reducers: {
//         increment: (state)=>{ 
//             state.count = state.count+1
//         },
//         decrement: (state)=>{
//             state.count = state.count-1
//         },
//         setCount: (state,action)=>{
//             state.count = action.payload
//         }
//     }
// })

// export const {increment, decrement, setCount} = counterSlice.actions

// export default counterSlice.reducer

// import {createSlice} from '@reduxjs/toolkit'
// let initial = {
//     task : []
// }
// const taskSlice = createSlice({
//     name : "tasks",
//     initialState: initial,
//     reducers: {
//         setTask: (state,action)=>{
//             state.task = action.payload
//         }
//     }
// })

// export const {setTask}  =taskSlice.actions
// export default taskSlice.reducer

import { createSlice } from '@reduxjs/toolkit'

const counterSlice = createSlice({
  name: 'tasks',
  initialState: {
    taskList: []
  },
  reducers: {
    addTask: (state, action) => {
      state.taskList.push(action.payload)
    }
  }
})

export const { addTask} = counterSlice.actions
export default counterSlice.reducer
