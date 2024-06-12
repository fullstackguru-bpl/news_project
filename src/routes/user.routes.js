const express = require("express");
const router = express.Router();
const authMiddleware=require("../middleware/auth")

const {
  signIn,
  signUp,
  verifyOtp
} = require("../controller/user.controller");

router.post("/login", signIn);

router.post("/signup", signUp);

router.post("/verifyotp", verifyOtp);

// router.put("/updateprofile", authMiddleware, updateProfile);

module.exports = router;
