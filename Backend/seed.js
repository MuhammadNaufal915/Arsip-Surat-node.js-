import User from "./models/UserModel.js";
import db from "./config/database.js";

(async () => {
    try {
        await db.sync();
        const user = await User.findOne({
            where: {
                username: "admin"
            }
        });
        if (!user) {
            await User.create({
                username: "admin",
                password: "password123", // Plain text as requested
                role: "admin"
            });
            console.log("Default User Created: admin / password123");
        } else {
            console.log("User admin already exists");
        }
    } catch (error) {
        console.log(error);
    }
})();
