import mongoose from "mongoose";

const businessShcema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    username: {
        type: String,
        trim: true
    },
    
    password: {
        type: String,
        required: true,
        minlength: 8
    },
    phone: {
        type: String,
        required: true,
        trim: true
    },
    role: { type: String, enum: ["business", "admin"], default: "business" },
    address: { type: String, trim: true },
    website: { type: String, trim: true },
    description: { type: String, trim: true },
    image: { type: String }
   
    
}, { timestamps: true })

const Business = mongoose.model("businesses",businessShcema)

export default Business;
