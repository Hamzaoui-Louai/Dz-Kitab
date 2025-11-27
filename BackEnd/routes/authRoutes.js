import { Router } from "express";
import { signUp , confirmEmail , login } from "../controllers/authControllers.js";
import { preventUserWithValidToken } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/signup",preventUserWithValidToken,signUp);
router.get("/confirmEmail",preventUserWithValidToken,confirmEmail);
router.post("/login",preventUserWithValidToken,login);

export default router;