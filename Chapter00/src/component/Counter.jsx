import React, { useState } from "react";

const Counter = () => {
  const [Counter, setCounter] = useState(0);
  const [visible, setvisible] = useState(false);
  // function IncreaseCount (){
  //     setCounter(Counter+1)
  // }

  function show() {
    setvisible(true);
  }
  return (
    <div>
      <button onClick={show}>Show Counter</button>
      {visible && (
        <>
          {Counter >= 0 && <p>{Counter}</p>} 
          <button onClick={() => setCounter(Counter + 1)}>Increase</button>
          <button onClick={() => setCounter(Counter - 1)}>Decrease</button>
          <button onClick={() => setCounter(0)}>Reset</button>
        </>
      )}
    </div>
  );
};

export default Counter;
