import { useRef } from "react"

const useDebounce=(callback,timerVal)=>{
  const timeRef = useRef()

  
  const debounceFn=(...args)=>{ //params : collects ALL arguments into an array
    if(timeRef.current) {
      clearTimeout(timeRef.current)
      console.log('query timeout')
    }
    timeRef.current= setTimeout(()=>{
      console.log('query with')
      callback(...args) //call : spreads array back into individual arguments
    },timerVal)
  }

  return debounceFn

}

export default useDebounce;