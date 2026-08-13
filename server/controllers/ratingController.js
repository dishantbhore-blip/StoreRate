const pool = require("../config/db");

const createRating = async (req, res) => {
    try {
        const { store_id, rating } = req.body;

        const user_id = req.user.userId;

        // Basic validation
        if (!store_id || !rating) {
            return res.status(400).json({
                success: false,
                message: "Store ID and rating are required"
            });
        }

        // Rating must be between 1 and 5
        if (rating < 1 || rating > 5) {
            return res.status(400).json({
                success: false,
                message: "Rating must be between 1 and 5"
            });
        }

        // Check if store exists
        const [stores] = await pool.query(
            "SELECT id FROM stores WHERE id = ?",
            [store_id]
        );

        if (stores.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Store not found"
            });
        }

        // Check if user has already rated this store
        const [existingRating] = await pool.query(
            `SELECT id
             FROM ratings
             WHERE user_id = ? AND store_id = ?`,
            [user_id, store_id]
        );

        if (existingRating.length > 0) {
            return res.status(409).json({
                success: false,
                message: "You have already rated this store"
            });
        }

        // Create rating
        const [result] = await pool.query(
            `INSERT INTO ratings
            (user_id, store_id, rating)
            VALUES (?, ?, ?)`,
            [user_id, store_id, rating]
        );

        res.status(201).json({
            success: true,
            message: "Rating submitted successfully",
            ratingId: result.insertId
        });

    } catch (error) {
        console.error("Create rating error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to submit rating"
        });
    }
};
const getStoreRatings = async (req, res) => {
    try {
        const { storeId } = req.params;

        const [ratings] = await pool.query(
            `SELECT
                ratings.id,
                ratings.user_id,
                ratings.store_id,
                ratings.rating,
                ratings.created_at,
                ratings.updated_at,
                users.name AS user_name
             FROM ratings
             JOIN users ON ratings.user_id = users.id
             WHERE ratings.store_id = ?
             ORDER BY ratings.created_at DESC`,
            [storeId]
        );

        res.status(200).json({
            success: true,
            count: ratings.length,
            ratings
        });

    } catch (error) {
        console.error("Get store ratings error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch ratings"
        });
    }
};
const getStoreRatingSummary = async (req, res) => {
    try {
        const { storeId } = req.params;

        const [result] = await pool.query(
            `SELECT
                COUNT(*) AS totalRatings,
                COALESCE(AVG(rating), 0) AS averageRating
             FROM ratings
             WHERE store_id = ?`,
            [storeId]
        );
        const [distributionRows] = await pool.query(
            `SELECT rating, COUNT(*) AS count FROM ratings WHERE store_id = ? GROUP BY rating`,
            [storeId]
        );
        const distribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
        distributionRows.forEach((row) => {
            distribution[row.rating] = Number(row.count);
        });

        res.status(200).json({
            success: true,
            storeId: Number(storeId),
            totalRatings: result[0].totalRatings,
            averageRating: Number(Number(result[0].averageRating).toFixed(2)),
            distribution
        });

    } catch (error) {
        console.error("Get rating summary error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch rating summary"
        });
    }
};
const getMyRatings = async (req, res) => {
    try {
        const [ratings] = await pool.query(
            `SELECT ratings.id, ratings.user_id, ratings.store_id, ratings.rating, ratings.created_at, ratings.updated_at,
                    stores.name AS store_name, stores.address AS store_address
             FROM ratings JOIN stores ON ratings.store_id = stores.id
             WHERE ratings.user_id = ? ORDER BY ratings.updated_at DESC`,
            [req.user.userId]
        );
        res.json({ success: true, count: ratings.length, ratings });
    } catch (error) {
        console.error("Get user ratings error:", error);
        res.status(500).json({ success: false, message: "Failed to fetch your ratings" });
    }
};
const updateRating = async (req, res) => {
    try {
        const { id } = req.params;
        const { rating } = req.body;

        const user_id = req.user.userId;

        // Validate rating
        if (!rating) {
            return res.status(400).json({
                success: false,
                message: "Rating is required"
            });
        }

        if (rating < 1 || rating > 5) {
            return res.status(400).json({
                success: false,
                message: "Rating must be between 1 and 5"
            });
        }

        // Check whether this rating belongs to the logged-in user
        const [existingRating] = await pool.query(
            `SELECT id
             FROM ratings
             WHERE id = ? AND user_id = ?`,
            [id, user_id]
        );

        if (existingRating.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Rating not found"
            });
        }

        // Update rating
        await pool.query(
            `UPDATE ratings
             SET rating = ?
             WHERE id = ? AND user_id = ?`,
            [rating, id, user_id]
        );

        res.status(200).json({
            success: true,
            message: "Rating updated successfully"
        });

    } catch (error) {
        console.error("Update rating error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to update rating"
        });
    }
};
const deleteRating = async (req, res) => {
    try {
        const { id } = req.params;

        const user_id = req.user.userId;

        // Check whether the rating belongs to the logged-in user
        const [existingRating] = await pool.query(
            `SELECT id
             FROM ratings
             WHERE id = ? AND user_id = ?`,
            [id, user_id]
        );

        if (existingRating.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Rating not found"
            });
        }

        // Delete rating
        await pool.query(
            `DELETE FROM ratings
             WHERE id = ? AND user_id = ?`,
            [id, user_id]
        );

        res.status(200).json({
            success: true,
            message: "Rating deleted successfully"
        });

    } catch (error) {
        console.error("Delete rating error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to delete rating"
        });
    }
};

module.exports = {
    createRating,
    getStoreRatings,
    getStoreRatingSummary,
    getMyRatings,
    updateRating,
    deleteRating
};
