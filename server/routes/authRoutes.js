const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const user = require("../models/user");

const router = express.Router();
//signup
router.post("/signup" , async(req , res)=>{
    const {name,email,password} = req.body;

    const hashedpassword = await bcrypt.hash(password,10);
    const user = new user({
        name ,
        email ,
        password : hashedpassword
    });
    await user.save();
    res.json({message :"USER REGISTERED"})
});
//login
router.post("/login" , async(req,res)=>{
    const { email,password}  = req.body;
    const User = user.findOne({email});
    if(!User) return res.status(400).json({
        message : "user not found !!"
    });

    const isMatch = await bcrypt.compare(password , user.password);
    if(!isMatch) return res.status(400).json({
        message : "incoorect password found!"
    });
    const token = jwt.sign(
        { id : user.id  , role : user.role},
        process.env.JWT_SECRET
    );
    res.json({token});
});
module.exports = router ;
