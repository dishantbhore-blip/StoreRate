const pool = require("../config/db");


// ==========================================
// CREATE STORE
// ==========================================

const createStore = async (req, res) => {
    try {
        const { name, email, address, owner_id } = req.body;

        const [result] = await pool.query(
            `INSERT INTO stores
            (name, email, address, owner_id)
            VALUES (?, ?, ?, ?)`,
            [name, email, address, owner_id || null]
        );

        res.status(201).json({
            success: true,
            message: "Store created successfully",
            storeId: result.insertId
        });

    } catch (error) {
        console.error("Create store error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to create store"
        });
    }
};
const updateStore = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email, address, owner_id } = req.body;

        const [result] = await pool.query(
            `UPDATE stores
             SET name = ?, email = ?, address = ?, owner_id = ?
             WHERE id = ?`,
            [name, email, address, owner_id || null, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Store not found"
            });
        }

        res.json({
            success: true,
            message: "Store updated successfully"
        });

    } catch (error) {
        console.error("Update store error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to update store"
        });
    }
};
const deleteStore = async (req, res) => {
    try {
        const { id } = req.params;

        const [result] = await pool.query(
            `DELETE FROM stores WHERE id = ?`,
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Store not found"
            });
        }

        res.json({
            success: true,
            message: "Store deleted successfully"
        });

    } catch (error) {
        console.error("Delete store error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to delete store"
        });
    }
};

// ==========================================
// GET ALL STORES
// ==========================================

const getAllStores = async (req, res) => {
    try {

    const [stores] = await pool.query(
    `SELECT
        stores.id,
        stores.name,
        stores.email,
        stores.address,
        stores.owner_id,
        stores.created_at,
        users.name AS owner_name,
        users.email AS owner_email,
        COALESCE(rating_summary.averageRating, 0) AS averageRating,
        COALESCE(rating_summary.totalRatings, 0) AS totalRatings
     FROM stores
     LEFT JOIN users
        ON stores.owner_id = users.id
     LEFT JOIN (
        SELECT store_id, AVG(rating) AS averageRating, COUNT(*) AS totalRatings
        FROM ratings
        GROUP BY store_id
     ) AS rating_summary ON rating_summary.store_id = stores.id
     ORDER BY stores.id DESC`
    );

        res.status(200).json({
            success: true,
            count: stores.length,
            stores: stores
        });

    } catch (error) {

        console.error("Get all stores error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch stores"
        });
    }
};

// ==========================================
// GET SINGLE STORE
// ==========================================

const getStoreById = async (req, res) => {
    try {
        const { id } = req.params;

    const [stores] = await pool.query(
        `SELECT
            stores.id,
            stores.name,
            stores.email,
            stores.address,
            stores.owner_id,
            stores.created_at,
            users.name AS owner_name,
            users.email AS owner_email,
            COALESCE(rating_summary.averageRating, 0) AS averageRating,
            COALESCE(rating_summary.totalRatings, 0) AS totalRatings
         FROM stores
         LEFT JOIN users
            ON stores.owner_id = users.id
         LEFT JOIN (
            SELECT store_id, AVG(rating) AS averageRating, COUNT(*) AS totalRatings
            FROM ratings
            GROUP BY store_id
         ) AS rating_summary ON rating_summary.store_id = stores.id
         WHERE stores.id = ?`,
        [id]
    );

        // Store not found
        if (stores.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Store not found"
            });
        }

        res.status(200).json({
            success: true,
            store: stores[0]
        });

    } catch (error) {
        console.error("Get store by ID error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch store"
        });
    }
};


const getMyStores = async (req, res) => {
    try {
        const [stores] = await pool.query(
            `SELECT stores.id, stores.name, stores.email, stores.address, stores.owner_id, stores.created_at,
                    COALESCE(rating_summary.averageRating, 0) AS averageRating,
                    COALESCE(rating_summary.totalRatings, 0) AS totalRatings
             FROM stores
             LEFT JOIN (
                SELECT store_id, AVG(rating) AS averageRating, COUNT(*) AS totalRatings
                FROM ratings GROUP BY store_id
             ) AS rating_summary ON rating_summary.store_id = stores.id
             WHERE stores.owner_id = ? ORDER BY stores.id DESC`,
            [req.user.userId]
        );
        res.json({ success: true, count: stores.length, stores });
    } catch (error) {
        console.error("Get owner stores error:", error);
        res.status(500).json({ success: false, message: "Failed to fetch your stores" });
    }
};

module.exports = {
    createStore,
    updateStore,
    deleteStore,
    getAllStores,
    getStoreById,
    getMyStores
};
