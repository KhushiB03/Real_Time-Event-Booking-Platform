const mongoose = require("mongoose");

const userSchema = new mongoose.schema({
    name : String,
    email : {type : String , unique : true},
    password : String,
    role : { type:String , default : "user"}
});

module.exports = mongoose.model("user" , userSchema);