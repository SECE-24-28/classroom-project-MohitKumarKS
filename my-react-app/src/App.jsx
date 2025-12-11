import "./App.css";
import ContactasComponent from "./assingment/contactas-component";
import HeadingComponent from "./Heading/Heading-component";
import ImpactComponent from "./Impact/impact-component";
import LeadersTomorrowComponent from "./leaders-tommorow/leaders-tommorow-component";
import MyportfolioComponent from "./MyPortfolio/Myportfolio-component";
import HelloWorldComponent from "./hello-world/hello-world-component.jsx";
import OurPromiseComponent from "./OurPromise/ourpromise-component.jsx";
import TrustedbyComponent from "./trusted-by/trusted-by-component";
import { Routes, Route, Form } from "react-router-dom";
import UsestateformComponent from "./use-state-form/use-state-form-component.jsx";
import FormComponent from "./Assingment2/Form-component.jsx";
import AdditionOperationComponent from "./addFruit/add-fruit-component.jsx";
import SignupFormComponent from "./signup-form-api/signup-form-component.jsx";
import UserFetchViaEmail from "./user-fetch-via-email/user-fetch-via-email.jsx"
function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<HeadingComponent />} />
        <Route path="/impact" element={<ImpactComponent />} />
        <Route path="/leaders-tommorow" element={<LeadersTomorrowComponent />} />
        <Route path="/my-portfolio" element={<MyportfolioComponent />} />
        <Route path="/hello-world" element={<HelloWorldComponent />} />
        <Route path="/our-promise" element={<OurPromiseComponent />} />
        <Route path="/trusted-by" element={<TrustedbyComponent />} />
        <Route path="/contact-as" element={<ContactasComponent />} />
        <Route path="/trusted-by" element={<TrustedbyComponent />} />
        <Route path="/useform" element={<UsestateformComponent/>} />
        <Route path="/form" element={<FormComponent/>} />
        <Route path="/addFruit" element={<AdditionOperationComponent/>} />
        <Route path="/signup" element={<SignupFormComponent/>} />
        <Route path="fetchbyemail" element={<UserFetchViaEmail/>} />
       </Routes>
    </div>
  );
}

export default App;