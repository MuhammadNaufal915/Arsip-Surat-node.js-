import express from "express";
import {
    getSuratKeluar,
    getSuratKeluarById,
    createSuratKeluar,
    updateSuratKeluar,
    deleteSuratKeluar
} from "../controllers/SuratKeluarController.js";
import { verifyUser } from "../middleware/AuthUser.js";

const router = express.Router();

router.get('/surat-keluar', verifyUser, getSuratKeluar);
router.get('/surat-keluar/:id', verifyUser, getSuratKeluarById);
router.post('/surat-keluar', verifyUser, createSuratKeluar);
router.patch('/surat-keluar/:id', verifyUser, updateSuratKeluar);
router.delete('/surat-keluar/:id', verifyUser, deleteSuratKeluar);

export default router;
