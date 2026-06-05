import { useState } from 'react'
import './App.css'

function App() {
  const[searchtxt, setSearchTxt] = useState('')
  return (
    <div>
      <h2>Swift Search</h2>
      <label htmlFor="searchbox">Search </label>
      <input id="searchbox" type="search" onChange={(e)=>setSearchTxt(e.target.value)}></input>
      <p>{searchtxt}</p>
    </div>
  )
}

export default App
