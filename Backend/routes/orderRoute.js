import express from "express";
import { addOrder, getOrder } from "../controllers/orderController.js";
import { isAuth } from "../middleware/isAuth.js";

const router = express.Router();

router.post("/add", isAuth, addOrder);
router.get("/get", isAuth, getOrder);

export default router;
