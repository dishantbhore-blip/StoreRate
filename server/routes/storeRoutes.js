const express = require("express");

const router = express.Router();

const {
    createStore,
    updateStore,
    deleteStore,
    getAllStores,
    getStoreById,
    getMyStores
} = require("../controllers/storeController");

const {
    authenticateToken
} = require("../middleware/authMiddleware");

const {
    authorizeRoles
} = require("../middleware/roleMiddleware");


// ==========================================
// CREATE STORE
// ==========================================

router.post(
    "/",
    authenticateToken,
    authorizeRoles("ADMIN"),
    createStore
);
router.put(
    "/:id",
    authenticateToken,
    authorizeRoles("ADMIN"),
    updateStore
);
router.delete(
    "/:id",
    authenticateToken,
    authorizeRoles("ADMIN"),
    deleteStore
);
// ==========================================
// GET ALL STORES
// ==========================================

router.get(
    "/",
    authenticateToken,
    getAllStores
);
router.get(
    "/mine",
    authenticateToken,
    authorizeRoles("OWNER"),
    getMyStores
);
// ==========================================
// GET SINGLE STORE
// ==========================================

router.get(
    "/:id",
    authenticateToken,
    getStoreById
);


module.exports = router;
