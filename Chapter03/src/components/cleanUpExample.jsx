import React, { useState , useEffect } from 'react'

const cleanUpExample = () => {
    const [count , setCount] = useState(0)

    useEffect(() => {
      console.log("effect runs" , count)
    
      return () => {
        console.log("clean up runs" , count)
      }
    }, [count])
    
  
  return (
    <div>

        <button onClick={()=> setCount(count + 1)}> clicks ===={'>'} {count}</button>


    </div>
  )
}

export default cleanUpExample