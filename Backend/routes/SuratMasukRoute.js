import express from "express";
import {
    getSuratMasuk,
    getSuratMasukById,
    createSuratMasuk,
    updateSuratMasuk,
    deleteSuratMasuk
} from "../controllers/SuratMasukController.js";
import { verifyUser } from "../middleware/AuthUser.js";

const router = express.Router();

router.get('/surat-masuk', verifyUser, getSuratMasuk);
router.get('/surat-masuk/:id', verifyUser, getSuratMasukById);
router.post('/surat-masuk', verifyUser, createSuratMasuk);
router.patch('/surat-masuk/:id', verifyUser, updateSuratMasuk);
router.delete('/surat-masuk/:id', verifyUser, deleteSuratMasuk);

export default router;
