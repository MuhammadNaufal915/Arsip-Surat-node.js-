import User from "../models/UserModel.js";
import path from "path";
import fs from "fs";

export const Login = async (req, res) => {
    if (!req.body.username || !req.body.password) return res.status(400).json({ msg: "Please provide username and password" });
    const user = await User.findOne({
        where: {
            username: req.body.username
        }
    });
    if (!user) return res.status(404).json({ msg: "User not found" });

    // Plain text password comparison as requested
    if (user.password !== req.body.password) return res.status(400).json({ msg: "Wrong Password" });

    req.session.userId = user.uuid;
    const id = user.id;
    const username = user.username;
    const role = user.role;
    res.status(200).json({ uuid: user.uuid, username, role });
}

export const Me = async (req, res) => {
    if (!req.session.userId) {
        return res.status(401).json({ msg: "Please login to your account!" });
    }
    const user = await User.findOne({
        attributes: ['uuid', 'username', 'role', 'url'],
        where: {
            uuid: req.session.userId
        }
    });
    if (!user) return res.status(404).json({ msg: "User not found" });
    res.status(200).json(user);
}

export const Logout = (req, res) => {
    req.session.destroy((err) => {
        if (err) return res.status(400).json({ msg: "Cannot logout" });
        res.status(200).json({ msg: "Logout successfully" });
    });
}

export const UpdateProfile = async (req, res) => {
    if (!req.session.userId) {
        return res.status(401).json({ msg: "Please login to your account!" });
    }
    const user = await User.findOne({
        where: {
            uuid: req.session.userId
        }
    });
    if (!user) return res.status(404).json({ msg: "User not found" });

    const { username, password } = req.body;

    let fileUrl = user.url;

    if (req.files && req.files.file) {
        const file = req.files.file;
        const fileSize = file.data.length;
        const ext = path.extname(file.name);
        // Force file name to be unique or user-specific
        const fileName = file.md5 + ext;
        const allowedType = ['.png', '.jpg', '.jpeg'];

        if (!allowedType.includes(ext.toLowerCase())) return res.status(422).json({ msg: "Invalid Images" });
        if (fileSize > 5000000) return res.status(422).json({ msg: "Image must be less than 5 MB" });

        // Delete old image if it's not the default one (optional logic, but good for cleanup)
        if (user.url) {
            const oldPath = `./public/images/${path.basename(user.url)}`;
            // Check if file exists and delete (omitted for simplicity, or we can just overwrite)
        }

        file.mv(`./public/images/${fileName}`, (err) => {
            if (err) return res.status(500).json({ msg: err.message });
        });

        // Construct URL based on backend port
        fileUrl = `${req.protocol}://${req.get("host")}/images/${fileName}`;
    }

    try {
        user.username = username || user.username;
        if (password && password !== "") {
            user.password = password;
        }
        user.url = fileUrl;

        await user.save();
        res.status(200).json({ msg: "Profile Updated Successfully" });
    } catch (error) {
        res.status(400).json({ msg: error.message });
    }
}
