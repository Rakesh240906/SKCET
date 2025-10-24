// import {configureStore} from "@reduxjs/toolkit";
// import counterReducer from './Slices/counterSlice'

// export const store = configureStore({ 
//     reducer: {
//         task: counterReducer //'counter' is the name of the slice (same give in counterSlice.js file) 
//     }
// })

import { configureStore } from '@reduxjs/toolkit'
import taskReducer from './Slices/counterSlice'

export const store = configureStore({
  reducer: {
    tasks: taskReducer
  }
})


