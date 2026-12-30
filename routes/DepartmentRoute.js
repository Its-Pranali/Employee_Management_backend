import express from "express";

import { getDepartment, saveDepartment, updateDepartment, deleteDepartment } from "../controller/DepartmentController.js";

const router = express.Router();

router.get('/departments',getDepartment);
router.post('/saveDepartment',saveDepartment);
router.put('/department/:id',updateDepartment);
router.delete('/department/:id',deleteDepartment);

export default router;