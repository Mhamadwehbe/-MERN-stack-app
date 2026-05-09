import express from "express";
import {getGoal,setGoal } from "../controller/goalController.js"
import {auth} from "../middleware/auth.js";

const router = express.Router();

router.get("/",auth, getGoal);
router.post("/",auth,setGoal);

export default router;