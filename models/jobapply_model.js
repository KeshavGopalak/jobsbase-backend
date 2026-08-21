import mongoose from "mongoose";

const applySchema = new mongoose.Schema({
    userId: { type: String },
    jobID: {
        type: String,
        required: true
    },
    busiID: { type: String },
    name: {
        type: String,
        required: true
    },
    
    email: {
        type: String,
        required: true
    },
    number: { type: String },
    phone: { type: String, required: true },
    degree: {
        type: String,
        required: true
    },
    fos: { type: String },
    fieldOfStudy: { type: String, required: true },
    school: {
        type: String,
        required: true
    },
    from: { type: String },
    to: { type: String },
    fromYear: { type: String, required: true },
    toYear: { type: String, required: true },
    skills: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    }
}, { timestamps: true })

const Apply = mongoose.model("apply", applySchema)

export default Apply ;
