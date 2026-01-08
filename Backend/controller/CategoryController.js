import Category from "../models/CategoryModel.js";

export const getCategories = async (req, res) => {
    try {
        const response = await Category.findAll();
        res.status(200).json(response);
    } catch (error) {
        res.status(500).json({ msg: error.message });
    }
}

export const getCategoryById = async (req, res) => {
    try {
        const response = await Category.findOne({
            where: {
                uuid: req.params.id
            }
        });
        res.status(200).json(response);
    } catch (error) {
        res.status(500).json({ msg: error.message });
    }
}

export const createCategory = async (req, res) => {
    const { name, description } = req.body;
    try {
        await Category.create({
            name: name,
            description: description
        });
        res.status(201).json({ msg: "Category Created Successfuly" });
    } catch (error) {
        res.status(400).json({ msg: error.message });
    }
}

export const updateCategory = async (req, res) => {
    const category = await Category.findOne({
        where: {
            uuid: req.params.id
        }
    });
    if (!category) return res.status(404).json({ msg: "Category tidak ditemukan" });
    const { name, description } = req.body;
    try {
        await Category.update({
            name: name,
            description: description
        }, {
            where: {
                uuid: req.params.id
            }
        });
        res.status(200).json({ msg: "Category Updated Successfuly" });
    } catch (error) {
        res.status(400).json({ msg: error.message });
    }
}

export const deleteCategory = async (req, res) => {
    const category = await Category.findOne({
        where: {
            uuid: req.params.id
        }
    });
    if (!category) return res.status(404).json({ msg: "Category tidak ditemukan" });
    try {
        await Category.destroy({
            where: {
                uuid: req.params.id
            }
        });
        res.status(200).json({ msg: "Category Deleted Successfuly" });
    } catch (error) {
        res.status(400).json({ msg: error.message });
    }
}
