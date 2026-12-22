import { useState } from "react";
const Counter = ()=>{
    const [ count, setCount ] = useState(0);
    const increment = ()=>{
      setCount((prevCount)=>prevCount+1);
    };
    return (
        <div id="counter">
            <button onClick={increment} id="counter-button">Click me</button>
            <br/>
            <br/>
            <p>You've clicked the button {count} time{count > 1 || count == 0 ? 's': ''}</p>
        </div>
    );
};

export default Counter;