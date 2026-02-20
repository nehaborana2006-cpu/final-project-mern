const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
    fullname: String,
    password: String,
    email: String,
    
})

const User = mongoose.model('User', userSchema)


module.exports = User