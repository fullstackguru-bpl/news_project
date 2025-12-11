const jwt = require("jsonwebtoken");
const User = require('../model/user.model'); 
const secret = process.env.SECRETKEY;
const axios = require("axios");
const fs = require('fs-extra');
const path = require('path');




function generateOTP() {
  return Math.floor(1000 + Math.random() * 9000).toString();
}

// Function for signup

const testotp = async (req, res) => {
  try {
    const { to, title, body } = req.body;
   
    let token = to; // Replace with the actual FCM token
    if (!token || typeof token !== 'string') {
      throw new Error('Invalid FCM token provided');
    }
    await sendNotif(token, "Test Notification", `How are you?`);
    res.json({
      status: "success",
    });
  } catch (error) {
    console.error("Notification API error:", error.message);
    res.status(500).json({
      status: "fail",
      error: error.message,
    });
  }
}

const signUp = async (req, res) => {
  try {
    const { name, phoneNumber, emailId, userType, password } = req.body;

    if (!name || !phoneNumber || !userType || !emailId || !password) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    let existingUser;
    if (emailId) {
      existingUser = await User.findOne({ emailId });
    }

    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const newUser = new User({
      name,
      phoneNumber,
      emailId,
      userType,
      password
    });
    await newUser.save();
    //console.log("xyz", newUser);
    
    return res.status(200).json({ message: `Signup scuessfully`, otp, user: newUser });
  } catch (err) {
    return res.status(500).json({ message: "Server error"+err });
   
  }
};


// Function for signin

const signIn1 = async (req, res) => {
  try {
    const {emailId, password } = req.body;

    if (!emailId && !password) {
      return res.status(400).json({ message: "email or password is needed" });
    }

    let existingUser;
    if (emailId) {
      existingUser = await User.findOne({ emailId });
    }

    if (!existingUser) {
      return res.status(404).json({ message: 'User not found, create your account' });
    }

    await existingUser.save();

    return res.status(200).json({ message: `Login are scuessfull`, user: existingUser })
  } catch (err) {
    return res.status(500).json({ message: 'Internal server error' });
  }
};


//veriyotp
const signIn = async (req, res) => {
  try {
    const {emailId, password } = req.body;

    const user = await User.findOne({ emailId: emailId, password: password });

    if (!user) {
      return res.status(400).send({ message: "Invalid User" });
    }
    // JWT token
    const token = jwt.sign({ userId: user._id }, secret, {
      expiresIn: "24h",
    });

    res.status(200).send({ token : token, user: user});
  } catch (error) {
    res.status(500).send({ message: "Internal server error" });
  }
};

const userProfile = async (req, res) => {
  const userId = req.params.userId;

  const validUser = await User.findOne({ _id: userId });
  if (validUser) {
    try {
      res.status(200).json(validUser);
    } catch (err) {
      console.error('Error fetching User:', err);
      res.status(500).json({ message: 'Server error' });
    }  }
};




// POST request for file upload



const uplodeimage = async (req, res) => {

    const { userId } = req.params;
    const imageName = req.file.filename;
    

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).send('User not found');
    }

    // Delete the old image file if it exists
   

     // const oldImagePath = path.join(__dirname, 'uploads/', user.image);
    
      // Asynchronous function to remove the old image
      try {
       
        user.image = imageName;
        await user.save();
        res.send(user);
      } catch (err) {
        console.error(`Error removing old image ${user.image}:`, err);
        // Handle error appropriately, e.g., notify user or retry operation
      }
    


};

const uplodeimage1 = async (req, res) => {

  const userId = req.body.userId;
  const imageName = req.file.filename;

  console.log(imageName);

  const user = await User.findById(userId);
  if (!user) {
    return res.status(404).send('User not found');
  }
  user.image = imageName;
  await user.save();
  res.send(user);
};


//update 
const ProfileUpdate = async (req, res) => {
  const userId = req.params.userId;
  const updates = req.body;
  
  try {
    const updateduser = await User.findByIdAndUpdate(userId, updates, {
      new: true, 
    });

    if (!updateduser) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json({ message: 'User updated successfully', updateduser });
  } catch (err) {
    console.error('Error updating User:', err);
    res.status(500).json({ message: 'Server error' });
  }
};
const list_user = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const changepassword = async (req, res) => {
  const userId = req.params.userId;
  const { currentPassword, newPassword } = req.body;

  existingUser = await User.findOne( {_id : userId, password: currentPassword });
  try {
    const updateduser = await User.findByIdAndUpdate(userId, { password: newPassword }, {
      new: true, 
    });

    if (!existingUser) {
      return res.status(404).json({ message: 'Current password is incorrect.' });
    }
    res.status(200).json({ message: 'Password has been changed successfully.', updateduser });
  } catch (err) {
    console.error('Error updating User:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

const reporterlist = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (user == null) {
      return res.status(404).json({ message: 'User not found' });
    }

    await user.remove();
    res.json({ message: 'User deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
  
};



module.exports = {
  testotp,
  signUp,
  signIn,
  userProfile,
  ProfileUpdate,
  changepassword,
  uplodeimage,
  reporterlist,
  uplodeimage1,
  list_user
};




