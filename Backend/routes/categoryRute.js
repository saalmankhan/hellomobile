import express from "express";
import {
  Addcategory,
  DeleteCategory,
  EditCategory,
  getCategories,
} from "../controllers/categoryController.js";
import { isAuth } from "../middleware/isAuth.js";

const router = express.Router();

router.post("/add", isAuth, Addcategory);
router.get("/get", isAuth, getCategories);
router.put("/:id", isAuth, EditCategory);
router.delete("/:id", isAuth, DeleteCategory);

export default router;
