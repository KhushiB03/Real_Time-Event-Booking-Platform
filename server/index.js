const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bookingRoutes = require("./routes/bookingRoutes");
const {server, Server} = require("socket.io");
require("dotenv").config()

const app = express();
const server  = http.createServer(app);
app.use(cors());
app.use(express.json());
app.use("api/booking",bookingRoutes(io));
app.use("api/auth" , require("./routes/authRoutes"));

const io = new Server(server,{
    cors:{
        origin :"*",
    },
});
//socket hmesha io ke andr hota h
//io means for all users
io.on("connection" , (socket)=>{
    console.log("user connected" , socket.id);
    //for each specific user
    socket.on("disconnect",()=>{
        console.log("user disconnected :",socket.id);
    });
});

mongoose.connect(process.env.MONGO_URL)
.then(()=>console.log("MONGOOSE CONNECTED"))
.catch(err=> console.log(err));

app.get("/",(req,res)=>{
    res.send("EVENT BOOKING API RUNNING");
});

const PORT = process.env.PORT || 5000;
server.listen(PORT ,()=>{
    console.log(`SERVER RUNNING AT PORT ${PORT}`)
});