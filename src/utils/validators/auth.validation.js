import { body } from "express-validator";

const registerValidation = [
    body("fullname")
        .trim()
        .notEmpty()
        .withMessage("Fullname is required")
        .isLength({ min: 2, max: 50 })
        .withMessage("Fullname must be 2-50 characters"),
    body("username")
        .trim()
        .notEmpty()
        .withMessage("Username is required")
        .isLength({ min: 3, max: 30 })
        .withMessage("Username must be 3-30 characters"),
    body("email")
        .trim()
        .notEmpty()
        .withMessage("Email is required")
        .isEmail()
        .withMessage("Must be a valid email"),
    body("password")
        .notEmpty()
        .withMessage("Password is required")
        .isLength({ min: 6 })
        .withMessage("Password must be at least 6 characters"),
];

const loginValidation = [
    body("password")
        .notEmpty()
        .withMessage("Password is required")
        .isLength({ min: 6 })
        .withMessage("Password must be at least 6 characters"),
    body("email")
        .optional()
        .isEmail()
        .withMessage("Must be a valid email"),
    body("username")
        .optional()
        .isLength({ min: 3 })
        .withMessage("Username must be at least 3 characters"),
];

export {
    registerValidation,
    loginValidation,
};
