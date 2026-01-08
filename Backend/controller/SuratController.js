import SuratMasuk from "../models/SuratMasukModel.js";
import SuratKeluar from "../models/SuratKeluarModel.js";
import Category from "../models/CategoryModel.js";
import Users from "../models/UserModel.js";
import { Op } from "sequelize";
import fs from "fs";
import path from "path";

// Surat Masuk
export const getSuratMasuk = async (req, res) => {
    try {
        const response = await SuratMasuk.findAll({
            include: [
                { model: Users, attributes: ['name', 'email'] },
                { model: Category, attributes: ['name'] }
            ]
        });
        res.status(200).json(response);
    } catch (error) {
        res.status(500).json({ msg: error.message });
    }
}

export const getSuratMasukById = async (req, res) => {
    try {
        const response = await SuratMasuk.findOne({
            where: {
                uuid: req.params.id
            },
            include: [
                { model: Users, attributes: ['name', 'email'] },
                { model: Category, attributes: ['name'] }
            ]
        });
        res.status(200).json(response);
    } catch (error) {
        res.status(500).json({ msg: error.message });
    }
}

export const createSuratMasuk = async (req, res) => {
    if (req.files === null) return res.status(400).json({ msg: "No File Uploaded" });
    const name = req.body.perihal;
    const file = req.files.file;
    const fileSize = file.data.length;
    const ext = path.extname(file.name);
    const fileName = file.md5 + ext;
    const url = `${req.protocol}://${req.get("host")}/files/${fileName}`;
    const allowedType = ['.png', '.jpg', '.jpeg', '.pdf', '.doc', '.docx'];

    if (!allowedType.includes(ext.toLowerCase())) return res.status(422).json({ msg: "Invalid Images/File" });
    if (fileSize > 5000000) return res.status(422).json({ msg: "Image must be less than 5 MB" });

    file.mv(`../Frontend/public/files/${fileName}`, async (err) => {
        if (err) return res.status(500).json({ msg: err.message });
        try {
            await SuratMasuk.create({
                no_surat: req.body.no_surat,
                asal_surat: req.body.asal_surat,
                tanggal_surat: req.body.tanggal_surat,
                perihal: name,
                file_path: fileName,
                userId: req.session.userId,
                categoryId: req.body.categoryId
            });
            res.status(201).json({ msg: "Surat Masuk Created Successfuly" });
        } catch (error) {
            console.log(error.message);
            res.status(500).json({ msg: error.message });
        }
    })
}

// Surat Keluar - Similar logic, simplified for now
export const getSuratKeluar = async (req, res) => {
    try {
        const response = await SuratKeluar.findAll({
            include: [
                { model: Users, attributes: ['name', 'email'] },
                { model: Category, attributes: ['name'] }
            ]
        });
        res.status(200).json(response);
    } catch (error) {
        res.status(500).json({ msg: error.message });
    }
}
