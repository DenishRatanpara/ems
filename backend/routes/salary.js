import express from 'express';
import * as salaryController from "../controllers/salary.controller.js";
import verifyUser from "../middlewares/user.middleware.js";

const router = express.Router();

router.post('/add', verifyUser, salaryController.addSalaryController);
router.get('/show/:id', verifyUser, salaryController.showSalary);
// router.get('/user-salary/:id',salaryController.ShowSalaryByUserId)


export default router;