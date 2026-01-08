import express from "express";
import AuthRoute from "./AuthRoute.js";
import KategoriRoute from "./KategoriRoute.js";
import SuratMasukRoute from "./SuratMasukRoute.js";
import SuratKeluarRoute from "./SuratKeluarRoute.js";

const router = express.Router();

router.use(AuthRoute);
router.use(KategoriRoute);
router.use(SuratMasukRoute);
router.use(SuratKeluarRoute);

export default router;
