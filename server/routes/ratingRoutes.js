const express = require("express");

const router = express.Router();

const {
    createRating,
    getStoreRatings,
    getStoreRatingSummary,
    getMyRatings,
    updateRating,
    deleteRating
} = require("../controllers/ratingController");
const {
    authenticateToken
} = require("../middleware/authMiddleware");

const {
    authorizeRoles
} = require("../middleware/roleMiddleware");



router.post(
    "/",
    authenticateToken,
    authorizeRoles("USER"),
    createRating
);
router.get(
    "/mine",
    authenticateToken,
    authorizeRoles("USER"),
    getMyRatings
);
router.get(
    "/store/:storeId",
    authenticateToken,
    getStoreRatings
);
router.get(
    "/store/:storeId/summary",
    authenticateToken,
    getStoreRatingSummary
);
router.put(
    "/:id",
    authenticateToken,
    authorizeRoles("USER"),
    updateRating
);
router.delete(
    "/:id",
    authenticateToken,
    authorizeRoles("USER"),
    deleteRating
);



module.exports = router;
