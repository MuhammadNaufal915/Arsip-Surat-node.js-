import SuratMasuk from "../models/SuratMasukModel.js";
import SuratKeluar from "../models/SuratKeluarModel.js";
import Category from "../models/CategoryModel.js";
import Users from "../models/UserModel.js";

export const dashboard = async (req, res) => {
    res.render('dashboard', {
        title: 'Dashboard',
        user: req.session.user || null
    });
}

export const login = (req, res) => {
    res.render('login', {
        title: 'Login'
    });
}

export const viewSuratMasuk = async (req, res) => {
    try {
        const surat = await SuratMasuk.findAll({
            include: [
                { model: Users, attributes: ['name'] },
                { model: Category, attributes: ['name'] }
            ]
        });
        res.render('surat_masuk/index', {
            title: 'Surat Masuk',
            data: surat,
            user: req.session.user // Pass user session info
        });
    } catch (error) {
        res.status(500).send(error.message);
    }
}

export const createSuratMasukPage = async (req, res) => {
    const categories = await Category.findAll();
    res.render('surat_masuk/create', {
        title: 'Tambah Surat Masuk',
        categories: categories,
        user: req.session.user
    });
}

export const viewSuratKeluar = async (req, res) => {
    try {
        const surat = await SuratKeluar.findAll({
            include: [
                { model: Users, attributes: ['name'] },
                { model: Category, attributes: ['name'] }
            ]
        });
        res.render('surat_keluar/index', {
            title: 'Surat Keluar',
            data: surat,
            user: req.session.user
        });
    } catch (error) {
        res.status(500).send(error.message);
    }
}

export const createSuratKeluarPage = async (req, res) => {
    const categories = await Category.findAll();
    res.render('surat_keluar/create', {
        title: 'Tambah Surat Keluar',
        categories: categories,
        user: req.session.user
    });
}
