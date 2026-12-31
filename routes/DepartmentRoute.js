import express from "express";

import { getDepartment, saveDepartment, updateDepartment, deleteDepartment, departmentCount } from "../controller/DepartmentController.js";

const router = express.Router();

router.get('/departments',getDepartment);
router.get('/department/count',departmentCount);
router.post('/saveDepartment',saveDepartment);
router.put('/department/:id',updateDepartment);
router.delete('/department/:id',deleteDepartment);

export default router;