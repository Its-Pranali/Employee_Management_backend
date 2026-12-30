import express from "express";

import { getRole, saveRole, updatedRole, deleteRole, RoleCount } from "../controller/RoleController.js";

const router = express.Router();

router.get('/roles',getRole);
router.get('/role/count',RoleCount);
router.post('/saveRole',saveRole);
router.put('/role/:id',updatedRole);
router.delete('/role/:id',deleteRole);

export default router;