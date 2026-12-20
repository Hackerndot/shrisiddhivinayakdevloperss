import { Router } from "express";
import rateLimit from "express-rate-limit";
import { adminLogin, logout } from "../controller/authController.js";
import { addProperty, deleteProperty, getDashboardStats, getLeads, getProperties, getPropertyById, updateProperty, updateLead, deleteLead, getSettings, updateSettings } from "../controller/adminController.js";
import { createUploadSignature } from "../utilis/cloudinary.js";
import { verifyAdmin } from "../middleware/auth.middleware.js";

const router = Router();

// FIX: Brute-force protection — max 10 login attempts per 15 minutes per IP
const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 10,
    standardHeaders: true,
    legacyHeaders: false,
    message: { success: false, message: 'Too many login attempts. Please try again in 15 minutes.' },
});

// Public Route (rate-limited)
router.post("/login", loginLimiter, adminLogin);

// Protected Routes
router.use(verifyAdmin);

router.get("/check-auth", (req, res) => res.status(200).json({ success: true, message: "Authenticated" }));
router.post("/logout", logout);
router.post("/add-property", addProperty);
router.put("/update-property/:id", updateProperty);
router.delete("/delete-property/:id", deleteProperty);
router.get("/properties", getProperties);
router.get("/property/:id", getPropertyById);
router.get("/leads", getLeads);
router.put("/leads/:id", updateLead);
router.delete("/leads/:id", deleteLead);
router.get("/settings", getSettings);
router.put("/settings", updateSettings);
router.get("/dashboard-stats", getDashboardStats);

router.post("/upload-signature", (req, res) => {
    try {
        const uploadParams = createUploadSignature({ folder: "properties" });
        res.status(200).json({ success: true, ...uploadParams });
    } catch (error) {
        console.error("Error generating Cloudinary signature:", error.message);
        res.status(500).json({ success: false, message: error.message || "Failed to generate upload signature" });
    }
});

export default router;