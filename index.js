const express = require('express')
const mongoose = require('mongoose')
require('dotenv').config()
const sendMessageRoute = require('./routes/sendMessage')
const cors = require("cors");



const server = express()
server.use(express.json())
server.use(cors({
    origin: "*" // for testing. For production, replace "*" with your frontend's URL
}));

mongoose.connect(process.env.MONGO_URI).then(()=>{
    console.log("Connected to MongoDB ✅");
})
.catch((e)=>{
    console.error("error: " + e);
    
})

server.use('/api/sendMessage', sendMessageRoute)
const PORT = process.env.PORT || 3000

server.listen(PORT, () => console.log("The server is running on http://localhost:3000"))

// abu112abu112abu112_db_user
// TOHCF8EuukRohigr