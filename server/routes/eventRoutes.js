const express = require("express");
const Event = require("../models/event");
const auth = ("../middlewares/authMiddleware");
const router = express.Router();

//create event (admin later)
router.post("/",async(req , res)=>{
    const event = new Event({
        title:req.body.title,
        date:req.body.date,
        totalSeats:req.body.totalSeats,
        availableSeats:req.body.totalSeats,
    });
    await event.save();
    res.json(event);
});
//get events
router.get("/",async(req,res)=>{
    const events = await Event.find();
    res.json(events);
});
module.exports = router;
