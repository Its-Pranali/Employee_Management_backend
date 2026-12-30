import express from "express";
import { getEmployee, saveEmployee, updateEmployee, deleteEmployee, searchEmployee } from "../controller/EmployeeController.js";

const router = express.Router();

router.get('/employees', getEmployee);
router.get('/search', searchEmployee);
router.post('/saveEmployee', saveEmployee);
router.put('/employee/:id', updateEmployee);
router.delete('/employee/:id', deleteEmployee);

export default router;