import express from "express";
import verifyUser from "../middlewares/user.middleware.js";
import * as dashboardController from "../controllers/dashboard.controller.js";

const router = express.Router();

router.get("/admin/stats", verifyUser, dashboardController.getAdminStats);
router.get("/employee/stats", verifyUser, dashboardController.getEmployeeStats);

export default router;
