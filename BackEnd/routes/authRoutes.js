import { Router } from "express";
import { signUp , confirmEmail , login } from "../controllers/authControllers";

const router = Router();

router.post("/signup",signUp);
router.get("/confirmEmail",confirmEmail);
router.post("/login",login);

export default router;