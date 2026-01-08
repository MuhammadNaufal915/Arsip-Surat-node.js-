import Kategori from "../models/CategoryModel.js";

export const getKategori = async (req, res) => {
    try {
        const response = await Kategori.findAll();
        res.status(200).json(response);
    } catch (error) {
        res.status(500).json({ msg: error.message });
    }
}

export const getKategoriById = async (req, res) => {
    try {
        const response = await Kategori.findOne({
            where: {
                uuid: req.params.id
            }
        });
        res.status(200).json(response);
    } catch (error) {
        res.status(500).json({ msg: error.message });
    }
}

export const createKategori = async (req, res) => {
    const { nama_kategori, keterangan } = req.body;
    try {
        await Kategori.create({
            nama_kategori: nama_kategori,
            keterangan: keterangan
        });
        res.status(201).json({ msg: "Kategori Created Successfuly" });
    } catch (error) {
        res.status(400).json({ msg: error.message });
    }
}

export const updateKategori = async (req, res) => {
    const kategori = await Kategori.findOne({
        where: {
            uuid: req.params.id
        }
    });
    if (!kategori) return res.status(404).json({ msg: "Kategori not found" });
    const { nama_kategori, keterangan } = req.body;
    try {
        await Kategori.update({
            nama_kategori: nama_kategori,
            keterangan: keterangan
        }, {
            where: {
                id: kategori.id
            }
        });
        res.status(200).json({ msg: "Kategori Updated Successfuly" });
    } catch (error) {
        res.status(400).json({ msg: error.message });
    }
}

export const deleteKategori = async (req, res) => {
    const kategori = await Kategori.findOne({
        where: {
            uuid: req.params.id
        }
    });
    if (!kategori) return res.status(404).json({ msg: "Kategori not found" });
    try {
        await Kategori.destroy({
            where: {
                id: kategori.id
            }
        });
        res.status(200).json({ msg: "Kategori Deleted Successfuly" });
    } catch (error) {
        res.status(400).json({ msg: error.message });
    }
}
