const express = require("express");
const cors = require("cors");
const pool = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const storeRoutes = require("./routes/storeRoutes");
const ratingRoutes = require("./routes/ratingRoutes");
const adminRoutes = require("./routes/adminRoutes");
const {
    authenticateToken
} = require("./middleware/authMiddleware");
const {
    authorizeRoles
} = require("./middleware/roleMiddleware");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/stores", storeRoutes);
app.use("/api/ratings", ratingRoutes);
app.use("/api/admin", adminRoutes);
app.get(
    "/api/protected",
    authenticateToken,
    (req, res) => {
        res.json({
            success: true,
            message: "You accessed a protected route",
            user: req.user
        });
    }
);

app.get("/", (req, res) => {
    res.json({
        message: "STORATE API RUNNING"
    });
});

app.get("/api/test-db", async (req, res) => {
    try {
        const [rows] = await pool.query(
            "SELECT DATABASE() AS database_name"
        );

        res.json({
            success: true,
            database: rows[0].database_name
        });
    } catch (error) {
        console.error("Database connection error:", error);

        res.status(500).json({
            success: false,
            message: "Database connection failed"
        });
    }
});


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});


app.get(
    "/api/admin-test",
    authenticateToken,
    authorizeRoles("ADMIN"),
    (req, res) => {
        res.json({
            success: true,
            message: "Welcome Admin"
        });
    }
);
app.get(
    "/api/user-test",
    authenticateToken,
    authorizeRoles("USER"),
    (req, res) => {
        res.json({
            success: true,
            message: "Welcome Normal User"
        });
    }
);
