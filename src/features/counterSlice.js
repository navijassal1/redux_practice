import { createSlice } from "@reduxjs/toolkit";

const counterSlice=createSlice({
  name:'counter',
  initialState:{
    value:0
  },
  reducers:{
    increament:state=>{
      console.log('plus')
      state.value+=1
    },
    decreament:state=>{
      console.log('minus')
      state.value-=1
    }
  }
})

export const {increament,decreament} = counterSlice.actions

export default counterSlice.reducer
