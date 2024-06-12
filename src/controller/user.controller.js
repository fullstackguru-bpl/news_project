const jwt = require("jsonwebtoken");
const User = require('../model/user.model'); 
const secret = process.env.SECRETKEY;

function generateOTP() {
  return Math.floor(1000 + Math.random() * 9000).toString();
}

// Function for signup

const signUp = async (req, res) => {
  try {
    const { name, phoneNumber, emailId, userType, countryCode } = req.body;

    if (!name || !phoneNumber || !userType || !emailId || !countryCode) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    let existingUser;
    if (phoneNumber) {
      existingUser = await User.findOne({ phoneNumber });
    } else {
      existingUser = await User.findOne({ emailId });
    }

    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const otp = generateOTP();
    const sendOTPTo = (countryCode === '+91') ? 'phoneNumber' : 'emailId';
    // const sendOTPTo = (countryCode === '+91') ? 'phoneNumber' : (countryCode === '+971') ? 'emailId' : 'unsupported';
    const formattedPhoneNumber = countryCode + phoneNumber;


    const newUser = new User({
      name,
      phoneNumber,
      emailId,
      userType,
      countryCode,
      otp,
      otpExpires: Date.now() + 120000
    });
    await newUser.save();

    return res.status(200).json({ message: `OTP sent via ${sendOTPTo} to user in ${formattedPhoneNumber}`, otp });
  } catch (err) {
    return res.status(500).json({ message: "Server error" });
  }
};


// Function for signin

const signIn = async (req, res) => {
  try {
    const { phoneNumber, emailId, countryCode } = req.body;

    if (!phoneNumber && !emailId) {
      return res.status(400).json({ message: "PhoneNumber or email is needed" });
    }

    let existingUser;
    if (phoneNumber) {
      existingUser = await User.findOne({ phoneNumber });
    } else {
      existingUser = await User.findOne({ emailId });
    }

    if (!existingUser) {
      return res.status(404).json({ message: 'User not found, create your account' });
    }

    if (existingUser.otp && existingUser.otpExpires > Date.now()) {
      return res.status(200).json({ message: 'OTP already exists' });
    }

    const otp = generateOTP();
    const sendOTPTo = (countryCode === '+91') ? 'phoneNumber' : 'emailId';
    const formattedPhoneNumber = countryCode + phoneNumber;


    existingUser.otp = otp;
    existingUser.otpExpires = Date.now() + 120000;
    await existingUser.save();

    return res.status(200).json({ message: `OTP sent via ${sendOTPTo} to user in ${formattedPhoneNumber}`, otp })
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

//veriyotp
const verifyOtp = async (req, res) => {
  try {
    const {otp}  = req.body;

    const user = await User.findOne({ otp });

    if (!user) {
      return res.status(400).send({ message: "Invalid OTP" });
    }

    await User.updateOne(
      { _id: user._id },
      { $unset: { otp: "", otpExpiresAt: "" } }
    );

    // JWT token
    const token = jwt.sign({ userId: user._id }, secret, {
      expiresIn: "1h",
    });

    res.status(200).send({ token });
  } catch (error) {
    console.error(error);
    res.status(500).send({ message: "Internal server error" });
  }
};


module.exports = {
  signUp,
  signIn,
  verifyOtp
};




