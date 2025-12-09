import React from "react";
import { HelloWorldStyle } from "./hello-world-style";
const HelloWorldComponent = () => {
  return (
    <HelloWorldStyle>
      <div classname="container">
        <div className="parent">
        <div className="square__child"></div>
        <div className="square__child1"></div>
        <div className="square__child2"></div>
      </div>
      <div className="parent1">
        <div className="square__child"></div>
        <div className="square__child1"></div>
        <div className="square__child2"></div>
      </div>
      </div>
    </HelloWorldStyle>
  );
};
export default HelloWorldComponent;