import Router from "express";
import * as settingController from "../controllers/setting.controller.js";
import verifyUser from "../middlewares/user.middleware.js";

const router = Router();

router.put('/change-password', verifyUser, settingController.changePasswordController); 
export default router;