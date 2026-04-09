import express from "express";
import { isAuth } from "../middleware/isAuth.js";
import { getData } from "../controllers/dashboardController.js";

const router = express.Router();

router.get("/get", isAuth, getData);

export default router;
