import { Router } from "express";
import { loginValidation, registerValidation } from "../utils/validators/auth.validation.js";
import { loginUser, registerUser } from "../controllers/user.controller.js";

const router = Router();

router.route("/register").post(
    registerValidation, 
    registerUser        
);

router.route("/login").post(
    loginValidation,   
    loginUser          
);

export default router;
