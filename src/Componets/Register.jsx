import { useState } from "react"
import axios from "axios";
import { Link,useNavigate } from "react-router-dom";
import Login from "./Login";


export default function Register()
{
    const navigate = useNavigate();
    const[value,Setvalue]=useState({
        username:"",
        password:"",
        newpassword:""
    });

    const handlechange=(e)=>{
        Setvalue({
            ...value,
            [e.target.name]:e.target.value
        });
    };

    function add(e)
    { 
        e.preventDefault();   
        if(value.username===""){
            alert("Please input list of name");
        }

        if(value.password !== value.newpassword || value.password==="" && value.newpassword===""){
            alert("Password does not match");
        }
        else{
            axios.post("http://localhost:3000/users",value)
            .then((res)=>console.log(res.data))
            .then((()=>alert("Added succesfully")))
            .catch(()=>alert("Server down"));
            Setvalue({
                username:"",
                password:"",
                newpassword:""
            });
            navigate("/");
        }
    }

    return(
        <>
    <div className="login-box">
        <h2>Registration</h2>

        <form>
            <input name="username" value={value.username} onChange={handlechange} type="text" placeholder="Enter Username" required/>
            <input name="password" value={value.password} onChange={handlechange} type="password" placeholder="Enter Password" required/>
            <input name="newpassword" value={value.newpassword} onChange={handlechange} type="password" placeholder="Enter conform Password" required/>
            <button  onClick={add}>Register</button>
        </form>

        <div className="link">
            <p>Don't have account? <Link to="/">Login</Link></p>
        </div>
    </div>

        </>
    )
}