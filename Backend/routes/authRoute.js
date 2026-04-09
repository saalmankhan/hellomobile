import express from "express"
import { DeleteUser, getUser, Login, Logout, Register, updateUserProfile } from "../controllers/authController.js"
import { isAuth } from "../middleware/isAuth.js";

const router = express.Router()

router.post("/register", Register)
router.post("/login", Login)
router.get("/get",isAuth, getUser)
router.delete("/:id",isAuth, DeleteUser)
router.get("/logout", Logout)
router.put("/profile",isAuth, updateUserProfile)

export default router