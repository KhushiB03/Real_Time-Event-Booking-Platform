import { useEffect, useState } from "react";
import API from "../services/api";
import socket from "../socket";

const Events = () => {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    API.get("/events")
      .then((res) => setEvents(res.data));
      socket.on("seatsUpdated",(data)=>{
        setEvents((prev)=>
        prev.map((e)=>
        e._id === data.eventId?{...e,availableSeats:data.availableSeats}:e)
      );
      });
      return()=>socket.off("seatsUpdated")
    },[]);

  return (
    <div>
      {events.map((e) => (
        <div key={e._id}>
          <h2>{e.title}</h2>
          <p>Date: {e.date}</p>
          <p>Seats left: {e.availableSeats}</p>
        </div>
      ))}
    </div>
  );
};

export default Events;
