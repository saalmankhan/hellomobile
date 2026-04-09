import express from "express";
import { isAuth } from "../middleware/isAuth.js";
import { AddProduct, DeleteProduct, EditProduct, exportProducts, getProducts } from "../controllers/productController.js";

const router = express.Router();

router.post("/add", isAuth, AddProduct);
router.get("/get", isAuth, getProducts);
router.put("/:id", isAuth, EditProduct);
router.delete("/:id", isAuth, DeleteProduct);
router.get("/export", isAuth, exportProducts);

export default router;
