const mongoose = require("mongoose");

let userSchema = new mongoose.Schema(
    {
        name: String,
        email: String,
        message: String
    }
)

const User = mongoose.model("User", userSchema)

module.exports = User