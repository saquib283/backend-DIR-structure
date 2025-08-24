import asyncHandler from "../utils/AsyncHandler.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import User from "../models/User.model.js";
import bcrypt from "bcrypt";
import { validationResult } from "express-validator";
import generateAccessAndRefreshTokens from "../utils/libs/generateTokens.js";

const registerUser = asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        throw new ApiError(400, "Validation failed", errors.array());
    }

    const { fullname, email, username, password } = req.body;
    console.log({
        fullname, email, username, password
    });


    const existedUser = await User.findOne({
        $or: [{ username: username.toLowerCase() }, { email: email.toLowerCase() }],
    });
    if (existedUser) {
        throw new ApiError(409, "User with email or username already exists");
    }
    const user = await User.create({
        fullname,
        username: username.toLowerCase(),
        email: email.toLowerCase(),
        password
    });

    const userResponse = await User.findById(user._id).select("-password -refreshToken");
    if (!userResponse) {
        throw new ApiError(500, "Something went wrong while registering the user");
    }
    console.log("User Response :", userResponse);


    return res
        .status(201)
        .json(new ApiResponse(201, userResponse, "User registered successfully"));
});

const loginUser = asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        throw new ApiError(400, "Validation failed", errors.array());
    }

    const { email, username, password } = req.body;

    console.log("Recieved Password :",password);
    
    if (!(username || email)) {
        throw new ApiError(400, "Username or email is required");
    }

    const findUser = await User.findOne({
        $or: [{ email: email?.toLowerCase() }, { username: username?.toLowerCase() }],
    });

    if (!findUser) {
        throw new ApiError(404, "User does not exist");
    }

    const isPasswordValid = await findUser.isPasswordCorrect(password);
    if (!isPasswordValid) {
        throw new ApiError(401, "Invalid user credentials");
    }

    const { accessToken, refreshToken } = await generateAccessAndRefreshTokens(findUser._id);

    const loggedInUser = await User.findById(findUser._id).select("-password -refreshToken");

    const cookieOptions = {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "Strict",
        maxAge: 7 * 24 * 60 * 60 * 1000,
    };

    return res
        .status(200)
        .cookie("accessToken", accessToken, cookieOptions)
        .cookie("refreshToken", refreshToken, cookieOptions)
        .json(
            new ApiResponse(
                200,
                { user: loggedInUser, accessToken, refreshToken },
                "User logged in successfully"
            )
        );
});

export { registerUser, loginUser };
