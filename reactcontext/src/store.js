//Configure Store

import {configureStore} from '@reduxjs/toolkit'
import counterReducer from './Slices/counterSlice'  //importing the reducer from the slice

export const store = configureStore({
    reducer: {
        counter: counterReducer
    } //reducer is an object which contains all the slices 
})




