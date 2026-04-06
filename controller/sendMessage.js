const User = require('../models/User')

const sendMessage = async (req, res) => {
    try{
        let {name, email, message} = req.body
    
        if(!name || !email || !message) return res.status(400).json({error: "All fields are required"})
        console.log(req.body)
        const newMessage = new User({name, email, message})
        await newMessage.save()
    
        return res.status(200).json({message: "Message sent succesfully", data: newMessage})
    }
    catch(error){
        console.log(error.message)
        return res.status(500).json({error: error.message})
    }
}

module.exports = sendMessage