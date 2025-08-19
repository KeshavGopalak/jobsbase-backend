import mongoose from "mongoose";

const applySchema = new mongoose.Schema({
    jobID: {
        type: String,
        require: true
    },
    busiID: {
        type: String,
        require: true
    },
    name: {
        type: String,
        require: true
    },
    
    email: {
        type: String,
        require: true
    },
    number: {
        type: String,
        require: true
    },
    degree: {
        type: String,
        require: true
    },
    fos: {
        type: String,
        require: true
    },
    school: {
        type: String,
        require: true
    },
    from: {
        type: String,
        require: true
    },
    to: {
        type: String,
        require: true
    },
    skills: {
        type: String,
        require: true
    },
    description: {
        type: String,
        require: true
    }
}, { timestamps: true })

const Apply = mongoose.model("apply", applySchema)

export default Apply ;
