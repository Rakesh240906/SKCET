import { createSlice } from "@reduxjs/toolkit";

let initial = {
    count: 0
}

export const counterSlice = createSlice({
    name: 'counter',
    initialState: initial,
    reducers: {
        increment : (state)=>{ // takes 2 parameters state and action
            state.count += 1
        },decrenment : (state)=>{
            state.count -= 1
        }
    }
})

export const {increment, decrenment} = counterSlice.actions

export default counterSlice.reducer

//Redux 8 steps
//->configureStare()
//->createSlice()
//->Intialstate()
//->reducer() - setter function
//->provider() - wrap on App.js
//->useSelector() - importing variables 
//->Action - Parameters of setter funtion
//->useDispatch() - importing setter function