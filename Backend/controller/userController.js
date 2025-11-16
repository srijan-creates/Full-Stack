const User = require("../model/userSchema");
const {generateJWT} = require("../utils/generateToken");
const bcrypt = require("bcrypt");



async function createUser(req, res) {
    try {
        const {
            name,
            email,
            password
        } = req.body;
        if (!name || !password || !email)
            return res.status(400).json({
                success: false,
                message: "Please fill all fields",
            });
        const checkForexitinUser = await User.findOne({
            email
        });
        if (checkForexitinUser) return res.status(400).json({
            success: false,
            message: "User already registered with this email"
        });
        let hashpassword = await bcrypt.hash(password, 10);
        const newUser = await User.create({
            name,
            email,
            password: hashpassword
        });
        let token = await generateJWT({email: newUser.email, id: newUser._id});
        return res.status(201).json({
            success: true,
            message: "User create successfully",
            user: {
                name: newUser.name,
                email: newUser.email,
                blogs: newUser.blogs,
            },
            token
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Server error",
            error: error.message,
        });
    }
}
async function userLogin(req, res) {
    try {
        const {password, email} = req.body;
        if (!password || !email) return res.status(400).json({success: false, message: "Please fill all fields"});
        const checkForexitinUser = await User.findOne({email});
        if (!checkForexitinUser)res.status(400).json({success: false, message: "Not register"});
        let checkPassword = await bcrypt.compare(password, checkForexitinUser.password);
        if(!checkPassword) res.status(500).json({success: false, message: "Invalid candidate"});
        let token = await generateJWT({email: checkForexitinUser.email, id: checkForexitinUser._id});
        return res.status(201).json({
            success: true,
            message: "User Login Successfully",
            user: checkForexitinUser,
            token
        })
    } catch (error) {
        res.status(500).json({success: false, message: "Server error", error: error.message});
    }
}


async function getUser(req, res) {
    try {
        const users = await User.find();
        return res.status(200).json({
            success: true,
            message: "Users fetched successfully",
            users
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Server error",
            error: error.message
        });
    }
}

async function getUserId(req, res) {
     try {
        const { id } = req.params;
        const user = await User.findById(id);
        if (!user) { return res.status(404).json({ success: false, message: "User not found" }); }
        return res.status(200).json({ success: true, message: "User fetched successfully ", user });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Please try again"
        });
    }
}
async function UpdateUser(req, res) {
    try {
        const { id } = req.params;
        const { name, password, email } = req.body;
        const updatedUser = await User.findByIdAndUpdate(id, { name, password, email }, { new: true });
        if (!updatedUser) return res.status(404).json({ success: false, message: "User not found" })
        return res.status(200).json({
            success: true,
            message: "User updated successfully",
            user: updatedUser
        });
    } catch (error) {
        return res.status(500).json({ success: false, message: "Error updating user" });

    }
}
async function DeleteUser(req, res) {
    try {
        const { id } = req.params;
        const deletedUser = await User.findByIdAndDelete(id);
        if (!deletedUser) { return res.status(404).json({ success: false, message: "User not found" }); }
        return res.status(200).json({ success: true, message: "User deleted successfully " });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Please try again"
        });
    }
}

module.exports = { createUser, getUser, getUserId, UpdateUser, DeleteUser, userLogin };