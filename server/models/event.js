const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
    title : String,
    date : Date,
    totalSeats : Number,
    availableSeats : Number
});

module.exports = mongoose.model("Event" , eventSchema);
