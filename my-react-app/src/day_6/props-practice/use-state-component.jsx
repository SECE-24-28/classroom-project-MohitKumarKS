import React, { useState } from "react";
const UseStateComponent = () => {
  const [sum, setSum] = useState(0);
  const fun1 = (value) => {
    setSum(sum + value);
    console.log("HEllo EShwar", sum + value);
  };
  return (
    <div>
      <h1>Counter</h1>
      {/* <button onClick={fun1}>Increase</button> */}
      <button onClick={() => fun1(1000)}>Increase</button>
    </div>
  );
};
export default UseStateComponent;