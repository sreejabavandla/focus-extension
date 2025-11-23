import { useState } from 'react'
import './App.css'

function App() {

  const handle25min = () => {
    startFocus(25);
  }

  const handle50min = () => {
    startFocus(50);
  }
 
  const startFocus = (mins) => {
    chrome.runtime.sendMessage({command: "START_FOCUS", minutes: mins})
  }

  return (
    <>
      <h1> Focus App </h1>
      <button onClick={() => handle25min()}> 25 min </button>
      <button onClick={() => handle50min()}> 50 min </button>


      
    </>
  )
}

export default App
