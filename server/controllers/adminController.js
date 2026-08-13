const pool = require("../config/db");

const getOverview = async (req, res) => {
    try {
        const [[users], [stores], [ratings]] = await Promise.all([
            pool.query("SELECT COUNT(*) AS totalUsers FROM users"),
            pool.query("SELECT COUNT(*) AS totalStores FROM stores"),
            pool.query("SELECT COUNT(*) AS totalRatings, COALESCE(AVG(rating), 0) AS averageRating FROM ratings")
        ]);
        res.json({ success: true, totals: {
            users: Number(users[0].totalUsers), stores: Number(stores[0].totalStores),
            ratings: Number(ratings[0].totalRatings), averageRating: Number(Number(ratings[0].averageRating).toFixed(2))
        } });
    } catch (error) {
        console.error("Admin overview error:", error);
        res.status(500).json({ success: false, message: "Failed to fetch dashboard data" });
    }
};

const getUsers = async (req, res) => {
    try {
        const [users] = await pool.query("SELECT id, name, email, address, role, created_at FROM users ORDER BY created_at DESC");
        res.json({ success: true, count: users.length, users });
    } catch (error) {
        console.error("Admin users error:", error);
        res.status(500).json({ success: false, message: "Failed to fetch users" });
    }
};

const getRatings = async (req, res) => {
    try {
        const [ratings] = await pool.query(
            `SELECT ratings.id, ratings.user_id, ratings.store_id, ratings.rating, ratings.created_at, ratings.updated_at,
                    users.name AS user_name, stores.name AS store_name, stores.address AS store_address
             FROM ratings JOIN users ON ratings.user_id = users.id JOIN stores ON ratings.store_id = stores.id
             ORDER BY ratings.updated_at DESC`
        );
        res.json({ success: true, count: ratings.length, ratings });
    } catch (error) {
        console.error("Admin ratings error:", error);
        res.status(500).json({ success: false, message: "Failed to fetch ratings" });
    }
};

module.exports = { getOverview, getUsers, getRatings };
