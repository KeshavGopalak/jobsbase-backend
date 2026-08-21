import bcrypt from "bcrypt";
import User from "../models/user_model.js";
import Business from "../models/business_model.js";
import { createToken } from "../auth.js";

const normalizeEmail = (email) => email?.trim().toLowerCase();
const isValidPassword = (password) => typeof password === "string" && password.length >= 8;

const matchesPassword = async (password, storedPassword) => {
    if (storedPassword?.startsWith("$2")) return bcrypt.compare(password, storedPassword);
    return password === storedPassword;
};

const hashPassword = (password) => bcrypt.hash(password, 12);

const regi = async (req, res) => {
    try {
        const { firstname, lastname, age, email, password } = req.body;
        const normalizedEmail = normalizeEmail(email);
        if (!firstname || !lastname || !age || !normalizedEmail || !isValidPassword(password)) {
            return res.status(400).json({ error: "all fields are required" })
        }
        
        const newUser = new User({
            firstname, lastname, age, email: normalizedEmail, password: await hashPassword(password)
        });
        await newUser.save();
        res.status(201).json({message: "user registered successfully"})
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
          message: "faikled to submoot the data", error: error.message
        })
    
      }
}
const UserLogin = async (req, res) => {
    
    try {
        const { email, password } = req.body;
        const normalizedEmail = normalizeEmail(email);
        if (!normalizedEmail || !password) {
            return res.status(400).json({ error: "all fields are required" });
        }
        const user = await User.findOne({ email: normalizedEmail });
        if (!user) {
            return res.status(401).json({ error: "Invalid email or password" });
        }
        if (!(await matchesPassword(password, user.password))) {
            return res.status(401).json({ error: "Invalid password" });
        }
        if (!user.role) user.role = "user";
        if (!user.password.startsWith("$2")) {
            user.password = await hashPassword(password);
        }
        await user.save();
        res.status(200).json({ message: "User logged in successfully", token: createToken(user), ut: user.role === "admin" ? "admin" : "individual", role: user.role, email: user.email,userName: user.firstname,id:`${user._id}` });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "failed to log in", error: error.message
        });
    }
}
const busilogin = async (req, res) => {
    try {
        const { email, password } = req.body;
        const normalizedEmail = normalizeEmail(email);
        if (!normalizedEmail || !password) {
            return res.status(400).json({ error: "all fields are required" });
        }
        const businessUser = await Business.findOne({ email: normalizedEmail });
        if (!businessUser) {
            return res.status(401).json({ error: "Invalid email or password" });
        }
        if (!(await matchesPassword(password, businessUser.password))) {
            return res.status(401).json({ error: "Invalid password" });
        }
        if (!businessUser.role) businessUser.role = "business";
        if (!businessUser.password.startsWith("$2")) {
            businessUser.password = await hashPassword(password);
        }
        await businessUser.save();
        res.status(200).json({ message: "Business user logged in successfully", token: createToken(businessUser), ut: businessUser.role === "admin" ? "admin" : "business", role: businessUser.role, email: businessUser.email , userName: businessUser.name, id: `${businessUser._id}` });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "failed to log in", error: error.message
        });
    }
}
const busyRegi = async (req, res) => {
    try {
        const { name, email, password, phone} = req.body;
        const normalizedEmail = normalizeEmail(email);
        if (!name || !phone || !normalizedEmail || !isValidPassword(password)) {
            return res.status(400).json({ error: "all fields are required" })
        }

        const newBusiness = new Business({
            name, email: normalizedEmail, password: await hashPassword(password), phone
        });
        await newBusiness.save();
        res.status(201).json({message: "user registered successfully"})
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
          message: "faikled to submoot the data", error: error.message
        })
    
      }
}
export default{
    regi,
    busyRegi,
    UserLogin,
    busilogin
}