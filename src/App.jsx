import { useState } from 'react'
import './App.css'
import { useEffect } from 'react'
import useDebounce from './hooks/useDebounce'

function App() {
  const[searchtxt, setSearchTxt] = useState('')
  const [users, setUser]=useState([])
  const [filterUsers , setfilterUsers] = useState([])
  const filterUsersFn=(searchVal)=>{
    setfilterUsers(users.filter((user)=>user.name.toLowerCase().includes(searchVal.toLowerCase())))
  }
  // call hook at top level — it RETURNS a function:
  // useDebounce (hook) → called at top level → returns debounceFn (regular function)
  // debounceFn (regular function) → called inside onChange → no rules violated!
  const debounceFn = useDebounce(filterUsersFn , 5000)
  const fetchData = async () => {
    const res = await fetch('https://jsonplaceholder.typicode.com/users')
    const resjson = await res.json()
    console.log('User Data:', resjson)
    setUser(resjson)
    setfilterUsers(resjson)
  }
  useEffect(() => {
    fetchData()
  }, [])

  console.log('filterUsers', filterUsers)

  // const debouncefn = (searchtxt) => {
  //   if(debounceref.current) {
  //     clearTimeout(debounceref.current)
  //     console.log('query timeout',searchtxt)
  //   }
  //   debounceref.current= setTimeout(()=>{
  //     console.log('query with',searchtxt)
  //     filterRef=users.filter((user)=>user.name.toLowerCase().includes(searchtxt.toLowerCase()))
  //     setfilterUsers(filterRef)
  //   },5000)
  // }
  return (
    <div>
      <h2>Swift Search</h2>
      <label htmlFor="searchbox">Search </label>
      <input id="searchbox" type="search" onChange={(e)=>{
        setSearchTxt(e.target.value)  // state updates async ,  so when debouncefn runs, searchtxt hasn't updated yet!
        debounceFn(e.target.value) //  pass e.target.value directly
      }}></input>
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
