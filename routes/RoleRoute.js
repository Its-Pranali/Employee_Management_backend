import express from "express";

import { getRole, saveRole, updatedRole, deleteRole } from "../controller/RoleController.js";

const router = express.Router();
router.get('/roles',getRole);
router.post('/saveRole',saveRole);
router.put('/role/:id',updatedRole);
router.delete('/role/:id',deleteRole);

export default router;