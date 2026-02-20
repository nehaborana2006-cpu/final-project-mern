const mongoose = require('mongoose')

const foodSchema = mongoose.Schema({
    name: String,
    price: Number,  
    description: String,
    image: String,
    category: String
})

const FOODITEMS = mongoose.model('food', foodSchema)

module.exports = FOODITEMS
