import db from "./config/database.js";
import Users from "./models/UserModel.js";
import Category from "./models/CategoryModel.js";
import SuratMasuk from "./models/SuratMasukModel.js";
import SuratKeluar from "./models/SuratKeluarModel.js";

// Sync Database
(async () => {
    try {
        await db.sync({ force: true });
        console.log('Database synced successfully!');
    } catch (error) {
        console.error('Error syncing database:', error);
    }
})();
