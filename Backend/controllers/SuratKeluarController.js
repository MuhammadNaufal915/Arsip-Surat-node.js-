import SuratKeluar from "../models/SuratKeluarModel.js";
import path from "path";
import fs from "fs";
import Category from "../models/CategoryModel.js";

export const getSuratKeluar = async (req, res) => {
    try {
        const response = await SuratKeluar.findAll({
            include: [Category]
        });
        res.json(response);
    } catch (error) {
        console.log(error.message);
    }
}

export const getSuratKeluarById = async (req, res) => {
    try {
        const response = await SuratKeluar.findOne({
            where: {
                uuid: req.params.id
            },
            include: [Category]
        });
        res.json(response);
    } catch (error) {
        console.log(error.message);
    }
}

export const createSuratKeluar = async (req, res) => {
    if (req.files === null) return res.status(400).json({ msg: "No File Uploaded" });
    const { nomor_surat, tujuan, tanggal_surat, perihal, kategori_id } = req.body;
    const file = req.files.file_surat;
    const fileSize = file.data.length;
    const ext = path.extname(file.name);
    const fileName = file.md5 + ext;
    const allowedType = ['.png', '.jpg', '.jpeg', '.pdf', '.doc', '.docx'];

    if (!allowedType.includes(ext.toLowerCase())) return res.status(422).json({ msg: "Invalid Images/File Type" });
    if (fileSize > 5000000) return res.status(422).json({ msg: "Image must be less than 5 MB" });

    file.mv(`./uploads/${fileName}`, async (err) => {
        if (err) return res.status(500).json({ msg: err.message });
        try {
            await SuratKeluar.create({
                nomor_surat: nomor_surat,
                tujuan: tujuan,
                tanggal_surat: tanggal_surat,
                perihal: perihal,
                file_surat: fileName,
                kategori_id: kategori_id,
                user_id: req.userId
            });
            res.status(201).json({ msg: "Surat Keluar Created Successfuly" });
        } catch (error) {
            console.log(error.message);
        }
    })
}

export const updateSuratKeluar = async (req, res) => {
    const surat = await SuratKeluar.findOne({
        where: {
            uuid: req.params.id
        }
    });
    if (!surat) return res.status(404).json({ msg: "No Data Found" });

    let fileName = "";
    if (req.files === null) {
        fileName = surat.file_surat;
    } else {
        const file = req.files.file_surat;
        const fileSize = file.data.length;
        const ext = path.extname(file.name);
        fileName = file.md5 + ext;
        const allowedType = ['.png', '.jpg', '.jpeg', '.pdf', '.doc', '.docx'];

        if (!allowedType.includes(ext.toLowerCase())) return res.status(422).json({ msg: "Invalid Images/File Type" });
        if (fileSize > 5000000) return res.status(422).json({ msg: "Image must be less than 5 MB" });

        const filepath = `./uploads/${surat.file_surat}`;
        if (fs.existsSync(filepath)) fs.unlinkSync(filepath);

        file.mv(`./uploads/${fileName}`, (err) => {
            if (err) return res.status(500).json({ msg: err.message });
        });
    }
    const { nomor_surat, tujuan, tanggal_surat, perihal, kategori_id } = req.body;
    try {
        await SuratKeluar.update({
            nomor_surat: nomor_surat,
            tujuan: tujuan,
            tanggal_surat: tanggal_surat,
            perihal: perihal,
            file_surat: fileName,
            kategori_id: kategori_id
        }, {
            where: {
                id: surat.id
            }
        });
        res.status(200).json({ msg: "Surat Keluar Updated Successfuly" });
    } catch (error) {
        console.log(error.message);
    }
}

export const deleteSuratKeluar = async (req, res) => {
    const surat = await SuratKeluar.findOne({
        where: {
            uuid: req.params.id
        }
    });
    if (!surat) return res.status(404).json({ msg: "No Data Found" });

    try {
        const filepath = `./uploads/${surat.file_surat}`;
        if (fs.existsSync(filepath)) {
            fs.unlinkSync(filepath);
        }
        await SuratKeluar.destroy({
            where: {
                id: surat.id
            }
        });
        res.status(200).json({ msg: "Surat Keluar Deleted Successfuly" });
    } catch (error) {
        console.log(error.message);
    }
}
