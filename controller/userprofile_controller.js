import User from "../models/user_model.js"
import Business from "../models/business_model.js";

const getUserProfile = async (req, res) => {
    try {
        const userId = req.query.userId;
        if (!userId) {
            return res.status(400).json({ error: "User ID is required" });
        }

        const user = await User.findById(userId) || await Business.findById(userId);
        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        res.status(200).json({
            firstname: user.firstname || user.name,
            lastname: user.lastname || "",
            email: user.email,
            image: user.image,
            phone: user.phone,
            address: user.address,
            website: user.website,
            description: user.description,
            role: user.role
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Failed to fetch profile",
            error: error.message
        });
    }
};

const userprofile = async (req, res) => {
    try {
        const { userId, firstname, lastname, email, image, phone, address, website, description } = req.body;
        if (!userId || !email || (!firstname && !req.body.name)) {
            return res.status(400).json({ error: "All fields are required" });
        }
        const existing = await User.findById(userId) || await Business.findById(userId);
        if (!existing) return res.status(404).json({ error: "User not found" });
        const update = existing.role === "business" ? { name: firstname || req.body.name, email, phone, address, website, description, image } : { firstname, lastname, email, image };
        const Model = existing.role === "business" ? Business : User;
        const updatedUser = await Model.findByIdAndUpdate(userId, update, { new: true, runValidators: true });
        if (!updatedUser) {
            return res.status(404).json({ error: "User not found" });
        }
        res.status(200).json({ message: "Profile updated successfully", user: updatedUser });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Failed to update profile" });
    }
}



export default {
    userprofile,
    getUserProfile
}