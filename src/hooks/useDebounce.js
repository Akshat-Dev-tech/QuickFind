import { useEffect, useRef } from "react"

const useDebounce=(callback,timerVal)=>{
  const timeRef = useRef()
  const fnRef =useRef() // refer readme for use case
  useEffect(()=>{
    fnRef.current=callback;
  }, [callback])

  
  const debounceFn=(...args)=>{ //params : collects ALL arguments into an array
    if(timeRef.current) {
      clearTimeout(timeRef.current)
      console.log('query timeout')
    }
    timeRef.current= setTimeout(()=>{
      console.log('query with')
      fnRef.current(...args) //call : spreads array back into individual arguments
    },timerVal)
  }

  // Do I need to use result immediately?Return value
  // Do I need to trigger something later?Return functio
  // Do I need both?Return object or array
  // In this case we are returning fn , since we want to use it later on change as hooks can be only called on top level not inside event handlers
  return debounceFn

}

export default useDebounce;