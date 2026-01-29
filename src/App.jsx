import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useDispatch, useSelector } from 'react-redux'
import { decreament, increament } from './features/counterSlice'

function App() {

  const count =useSelector((state)=>state.counter.value)
  const dispatch=useDispatch()
  function handleIncreament(){
    dispatch(increament())
  }
  function handleDecreament(){
    dispatch(decreament())
  }

  return (
    <>
      <div>
      
        <h1>{count}</h1>

        <button onClick={handleIncreament}>increament</button>
        <button onClick={handleDecreament}>decreament</button>
      </div>
    
    </>
  )
}

export default App
