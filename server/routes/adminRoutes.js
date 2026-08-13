const express = require("express");
const { authenticateToken } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");
const { getOverview, getUsers, getRatings } = require("../controllers/adminController");

const router = express.Router();
router.use(authenticateToken, authorizeRoles("ADMIN"));
router.get("/overview", getOverview);
router.get("/users", getUsers);
router.get("/ratings", getRatings);

module.exports = router;
