import React, { useState } from "react";
import { FormStyle } from "./Form-style";
const FormComponent = () => {
      const [details, setDetails] = useState({ name: "", lastname: "" , college:"", year: "", email: "" , department: "", ugorpg: "" });
      const fun1 = (e) => {
        setDetails({ ...details, [e.target.name]: e.target.value });
      };
      const submitthings = () => {
        console.log("The details:", details);
      };
    return (
        <FormStyle>
            <div className="total">
                <div className="heading">
                    <span className="f">Welcome To </span><br />
                    Aptitude Guru Hem 
                    <span className="n"> LMS</span>
                    
                </div>
                <form action={submitthings}>
                    <div className="form">
                        <div className="firstline">
                            <div className="name">
                                <label className="labelname1" htmlFor="name">Name</label>
                                <input className="box1" type="text" id="name" name="name" onChange={fun1} />
                            </div>
                            <div className="lastname">
                                <label className="labelname2" htmlFor="lastname">Lastname</label>
                                <input className="box1" type="text" id="lastname" name="lastname" onChange={fun1} />
                            </div>
                        </div>
                        <div className="secondline">
                            <div className="college">
                                <label className="labelname3" htmlFor="college">Select College</label>
                                <input className="box2" type="text" id="college" name="college" onChange={fun1} />
                            </div>
                            <div className="year">
                                <label className="labelname4" htmlFor="year">Selected Passout Year</label>  
                                <input className="box2" type="text" id="year" name="year" onChange={fun1} />
                            </div>
                        </div>
                        <div className="thirdline">
                            <div className="department">
                                <label className="labelname5" htmlFor="department">Department</label>
                                <input className="box3" type="text" id="department" name="department" onChange={fun1}/>
                            </div>
                            <div className="ugorpg">
                                <label className="labelname6" htmlFor="ugorpg">UG/PG</label>
                                <input className="box3" type="text" id="ugorpg" name="ugorpg" onChange={fun1}/>
                            </div>
                        </div>
                        <div className="fourthline">
                            <div className="email">
                                <label className="labelname7" htmlFor="email">Email</label>
                                <input className="box4" type="email" id="email" name="email" onChange={fun1}/>  
                            </div>
                            <div className="mobile">
                                <label className="labelname8" htmlFor="mobile">Mobile</label>
                                <input className="box4" type="text" id="mobile" name="mobile" onChange={fun1}/>
                            </div>
                        </div>
                        <div className="fifthline">
                            <div className="password">
                                <label className="labelname9" htmlFor="password">Password</label>
                                <input className="box5" type="password" id="password" name="password" onChange={fun1}/>
                            </div>
                            <div className="cofirmpass">
                                <label className="labelname0" htmlFor="cofirmpass">Confirm Password</label>
                                <input className="box5" type="password" id="cofirmpass" name="cofirmpass" onChange={fun1}/>
                            </div>
                        </div>
                    </div>
                    <button className="but" type="submit">Submit</button>
                </form>
            </div>
        </FormStyle>
    );
};
export default FormComponent;