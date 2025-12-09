import "./App.css";
import { Routes, Route } from "react-router-dom";
// import HelloWorldComponent from "./day_1/hello-world/hello-world-component";
// import Form from "./day_1/form/form.jsx";
//import Webcomponent from "./day_1/task1/media.jsx";
//import Webcomponent from "./day_2/task2/media.jsx";
//import Position from "./day_2/positioning/position-component.jsx";
// import TrustedBy from "./day_3/day_2/task3/trusted-by-component.jsx";
// import Webcomponent from "./day_4/task4/media.jsx";
// import Webcomponent from "./day_4/task5/media.jsx";
// import Webcomponent from "./day_5/task5/our-promise.jsx";
import UseStateComponent from "./day_6/props-practice/use-state-component";
function App() {
  return (
    <div>
      <routes>
        <Route
          path="./day_6/props-practice/use-state-practice"
          element={<UseStateComponent />}
        />
      </routes>
    </div>
  );
  //return<HelloWorldComponent/>;
  // return <Form />;
  // return<Webcomponent/>;
  //return<Position/>;
  // return<TrustedBy/>;
}
export default App;
