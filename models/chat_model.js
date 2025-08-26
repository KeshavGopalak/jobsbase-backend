import mongoose from "mongoose";

const chatSchema = new mongoose.Schema({
    _id: { type: String, required: true },
    u1: { type: String, required: true },
    user1_type: { type: String },
    u2: { type: String, required: true },
    user2_type: { type: String },
    chats: [
        {
            id:
            {
                type: String,
                required: true
            },
            source:
            {
                type: String,
                required: true
            },
            destination:
            {
                type: String,
                required: true
            },
            message:
            {
                type: String,
                required: true
            },
            timestamps:{
                type:Date,
                default:Date.now,
                required: true
            },


        }
    ],
},
    { timestamps: true }
)
const Chat = mongoose.model("Chat", chatSchema);
export default Chat;
