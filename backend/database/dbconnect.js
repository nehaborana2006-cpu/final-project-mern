const mongoose = require('mongoose');
const mongoURL = 'mongodb://localhost:27017/BCAQuickBite'

const ConnectDB = function(){
 mongoose.connect(mongoURL)
 .then(function(){
    console.log("MongoDB database Connected  successfully");
 })//success block
 .catch(function(err){
    console.log('Could not connect to MongoDB:', err);  
 })//error block
}

module.exports = ConnectDB