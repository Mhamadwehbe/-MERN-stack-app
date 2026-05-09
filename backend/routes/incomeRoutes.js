import express from "express";

import { getIncomes, addIncome, updatedIncome, deleteIncome } from "../controller/incomeController.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();

router.get("/", auth,getIncomes);
router.post("/", auth,addIncome);
router.put("/:id",auth, updatedIncome);
router.delete("/:id",auth, deleteIncome);

export default router;