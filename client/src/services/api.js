//This file creates a reusable Axios instance with a base URL and attaches a JWT token from localStorage to every outgoing request using an interceptor, enabling authenticated API calls

//import axios
//axios used to send http request to the backend
import axios from "axios";
//an instance is created containing common url for backend
// it help us to avois writing entire url every time

const API = axios.create({
    baseURL :"http://localhost:5000/api"

});
//interceptor is a code block that runs at every request before the request goes to the backend
API.interceptors.request.use((req)=>{
    //login ke badd jwt ka token
    //ans then dave it into localstorage
    const token = localStorage.getItem("token");
    if(token){
        //agr token h toh re ke headers me save kro
        req.headers.Authorization = token;
        return req;
    }
    
})
export default API;
//Guard check karta hai → ID hai? → chipka deta hai → andar jao
