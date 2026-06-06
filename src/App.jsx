import { useState } from 'react'
import './App.css'
import { useEffect } from 'react'

function App() {
  const[searchtxt, setSearchTxt] = useState('')
  const [users, setUser]=useState([])
  const fetchData = async () => {
    const res = await fetch('https://jsonplaceholder.typicode.com/users')
    const resjson = await res.json()
    console.log('User Data:', resjson)
    setUser(resjson)
  }
  useEffect(() => {
    fetchData()
  }, [])

  let filterUsers = users.filter((user)=>user.name.toLowerCase().includes(searchtxt.toLowerCase()))
  console.log('filterUsers', filterUsers)
  return (
    <div>
      <h2>Swift Search</h2>
      <label htmlFor="searchbox">Search </label>
      <input id="searchbox" type="search" onChange={(e)=>setSearchTxt(e.target.value)}></input>
      <p>{searchtxt}</p>
      {
        filterUsers.length>0 && filterUsers.map((user)=>(
        <>
          <p>{user.id}</p>
          <p>{user.name}</p>
        </>
        ))
      }
    </div>
  )
}

export default App
