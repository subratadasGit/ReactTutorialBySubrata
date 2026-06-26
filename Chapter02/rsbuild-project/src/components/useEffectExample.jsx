import React, { useState, useEffect } from "react";

const useEffectExample = () => {
  const [count, setCount] = useState(0);
    
  function updateCount() {
    setCount(count + 1);
  }

  useEffect(() => {
    console.log("changed the count " + count);
  }, [count]);  // empty array --> runs only one time , [Value1 , Value2] --> when value1 and Value2 change --> run   

  return (
    <>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center", flexDirection:"Column"
        }}
      >
        {" "}
        <p>useEffect working Properly</p>
        <p>{count}</p>
        <button onClick={updateCount}>+1</button>
      </div>
    </>
  );
};

export default useEffectExample;
