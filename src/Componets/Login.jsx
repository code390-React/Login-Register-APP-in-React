import axios from "axios";
import { useEffect, useState } from "react"
import { Link,useNavigate } from "react-router-dom";

export default function Login()
{
    const navigate = useNavigate();

    const[user,Setuser]=useState([]);

    const[value,Setvalue]=useState({
        username:"",
        password:""
    });

    useEffect(()=>{
        axios
        .get("http://localhost:3000/users")
        .then((res)=>Setuser(res.data));
    },[]);

    const handlechange = (e)=>{
        Setvalue({
            ...value,
            [e.target.name]:e.target.value
        });
    };

    const userFound=(e)=>{
        e.preventDefault();

        const uservalidate = user.find((u)=>
            u.username===value.username && u.password===value.password
        );

        if(uservalidate)
        {
            alert("Successfully login")
            navigate("/home");
        }
        else{
            alert("Failed to Login");
        }
        Setvalue({
            username:"",
            password:""
        })
    }

    return(
        <>
    <div className="login-box">
        <h2>Login</h2>

        <form onSubmit={userFound}>
            <input name="username" onChange={handlechange} value={value.username} type="text" placeholder="Enter Username" required/>
            <input name="password" onChange={handlechange} value={value.password} type="password" placeholder="Enter Password" required/>
            <button type="submit">Login</button>
        </form>

        <div class="link">
            <p>Don't have account? <Link to="/Register">Register</Link></p>
        </div>
    </div>

        </>
    )
}