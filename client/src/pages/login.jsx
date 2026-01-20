import { useState } from "react";
import API from "../services/api";
import {useNavigate} from "react-router-dom";

//component always starts with capital
const Login=()=>{
    const [email,setEmail ] =useState("");
    const [password , setPassword] = useState("");
    const navigate = useNavigate();
    const handleLogin=async (e)=>{
        e.preventDefault();
        //backend ko data bhejna
        const res = await API.post("/auth/login" , {email,password});
        //backend me verify hone ke baad->
        //token browser me save kr dia locally 
        localStorage.setItem("token" , res.data.token);
        navigate("/");


    };
    return(
        <form onSubmit={handleLogin}>
            <input type="text" value={email} onChange={(e)=>setEmail(e.target.value)} />
            <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
            <button type="submit">LOGIN</button>

        </form>
    )
};
export default Login;