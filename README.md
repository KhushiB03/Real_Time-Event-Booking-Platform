🎟️ Real-Time Event Booking Platform

A full-stack web application that allows users to browse events, book seats securely, and receive real-time booking updates. The project simulates a real-world ticket booking system with authentication, real-time communication, and scalable backend architecture.

🚀 Features

User authentication using JWT

Secure REST APIs with Node.js & Express

Event listing and seat booking

Real-time seat availability updates using Socket.IO

Protected routes with middleware

Responsive frontend built with React, HTML, CSS

MongoDB for data storage

Clean and modular project structure

🛠️ Tech Stack
Frontend

React

HTML5

CSS3

Axios

Backend

Node.js

Express.js

MongoDB (Mongoose)

JSON Web Tokens (JWT)

Socket.IO

Tools

Git & GitHub

Postman

Environment Variables (dotenv)

📁 Project Structure
project-root/
│
├── server/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── controllers/
│   ├── config/
│   └── server.js
│
├── client/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── .env
├── package.json
└── README.md

🔐 Authentication Flow

User logs in / registers

Backend generates JWT token

Token is sent in request headers

Middleware verifies token before allowing access

⚙️ Installation & Setup
1️⃣ Clone the Repository
git clone https://github.com/KhushiB03/Real_Time-Event-Booking-Platform.git
cd Real_Time-Event-Booking-Platform

2️⃣ Backend Setup
cd server
npm install


Create a .env file:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key


Run backend:

npm start

3️⃣ Frontend Setup
cd client
npm install
npm start

📡 API Endpoints (Sample)
Method	Endpoint	Description
POST	/api/auth/register	Register user
POST	/api/auth/login	Login user
GET	/api/events	Fetch events
POST	/api/bookings	Book seats (Protected)
📈 Future Enhancements

Payment gateway integration

Admin dashboard

Seat selection UI

Email notifications

Cloud deployment

💡 Learning Outcomes

Implemented JWT authentication & middleware

Built real-time features using Socket.IO

Designed REST APIs

Improved understanding of full-stack architecture

Hands-on experience with MongoDB & React

👩‍💻 Author

Khushi
