import { useState } from "react"; 

export default function Counter() { 
  const [count, setCounter] = useState(0); 

  function handleClick() {
    setCounter(count + 1); 
  }

  return (
    <div className="section section-red">
      <h2>Counter click</h2>
      <p>{count}</p>
      <button className="click" onClick={handleClick}>+</button>
    </div>
  );
}