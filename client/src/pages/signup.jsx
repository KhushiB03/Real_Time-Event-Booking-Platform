import { useState } from "react";
import API from "../services/api";
import {useNavigate} from "react-router-dom";

const Signup=()=>{
    const [name ,setName]=useState("");
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const[role,setRole]=useState("");
    const navigate = useNavigate();

    const handleSubmit= async(e)=>{
        e.preventDefault();

        const res = await API.post("/auth/signup",{name,email,password,role});
        alert("signup successful");
        navigate("/auth/login");
        

    };
    return(
        <form onSubmit={handleSubmit}>
            <input type="text" value={name} placeholder="enter your name" onChange={(e)=>setName(e.target.value)}/>
            <input type="text" value={email} placeholder="enter your email" onChange={(e)=>setEmail(e.target.value)} />
            <input type="password" value={password} placeholder="entr your password" onChange={(e)=>setPassword(e.target.value)} />
            <input type="role" value={role} placeholder="enter your role" onChange={(e)=>setRole(e.target.value)}/>
            <button type="submit">SIGN UP</button>
        </form>

    );

};
export default Signup;