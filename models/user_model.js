import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    firstname: {
        type: String,
        required: true,
        trim: true
    },
    lastname: {
        type: String,
        required: true,
        trim: true
    },
    age: {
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
    password: {
        type: String,
        required: true,
        minlength: 8
    },
    schoolname: {
        type: String,
        trim: true
    },
    role: { type: String, enum: ["user", "admin"], default: "user" },
    image: { type: String },
    followedBusinesses: [{ type: mongoose.Schema.Types.ObjectId, ref: "businesses" }]
}, { timestamps: true })

const User = mongoose.model("users",userSchema)

export default User;
