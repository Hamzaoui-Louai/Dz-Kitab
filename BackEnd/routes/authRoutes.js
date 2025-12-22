import { Router } from "express";

import { signUp , confirmEmail , login } from "../controllers/authControllers.js";
import { preventUserWithValidToken } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/signup",preventUserWithValidToken,signUp);
router.get("/confirmEmail",preventUserWithValidToken,confirmEmail);
router.post("/login",preventUserWithValidToken,login);

import { signUp , confirmEmail , login } from "../controllers/authControllers";

const router = Router();

router.post("/signup",signUp);
router.get("/confirmEmail",confirmEmail);
router.post("/login",login);


export default router;