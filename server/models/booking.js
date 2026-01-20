const mongoose = require("mongoose");

const bookingSchema = new bookingSchema({
    userId : { type: mongoose.Schema.Types.ObjectId , ref :"user"},
    eventId : { type: mongoose.Schema.Types.ObjectId , ref : "Event"},
    seatsBooked : Number,
    status : {type : String , default : "confirmed"}
});

module.exports = mongoose.model("Booking" , bookingSchema);