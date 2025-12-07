import { Router } from "express";
import { signUp , confirmEmail , login , resendConfirmationEmail } from "../controllers/authControllers.js";
import { preventUserWithValidToken } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/signup",preventUserWithValidToken,signUp);
router.post("/confirmEmail",preventUserWithValidToken,confirmEmail);
router.post("/login",preventUserWithValidToken,login);
router.post("/resendConfirmationEmail",preventUserWithValidToken,resendConfirmationEmail);


export default router;