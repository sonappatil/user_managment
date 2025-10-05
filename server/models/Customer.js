const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
        trim: true
    },
    lastName: {
        type: String,
        required: true,
        trim: true
    },
    tel: {
        type: String,
        required: true,
        unique: true,   
        trim: true,
    },
    email: {        
        type: String,
        required: true,
        unique: true,  
    },
    details: {
    type: String,
    required: true,
  }
}, { timestamps: true });

module.exports = mongoose.model("Customer", customerSchema); 
       
