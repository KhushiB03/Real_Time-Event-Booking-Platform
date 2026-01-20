const express= require("express");
const Event = require("../models/booking");
const Booking = require("../models/booking");
module.exports=(io)=>{
    router = express.Router();
    router.post("/",async(req ,res)=>{
        //frontend se aay ahua data fetch krna
         const {eventId, seats }= req.body;
         //check kna 
         const event = await Event.findById(eventId);
         if(event.availableSeats <seats ){
            return res.status(400).json({
                message:"not enough seats"
            });
         }
         seats.availableSeats-=seats;
         await event.save();
         const booking = new Booking({
            userId:req.user.id,
            eventId,
            seatsBooked:seats,
         });
         await booking.save();
         //real time
         io.emit("seatsUpdated",{
            eventId,
            availableSeats:event.availableSeats,
         });
         res.json({message:"boking confirmed"});



    });
    return router;
}