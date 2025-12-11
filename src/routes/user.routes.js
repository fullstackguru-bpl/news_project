const express = require("express");
const multer  = require('multer');
const path = require('path');


const router = express.Router();
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/') // Uploads directory
  },
  filename: function (req, file, cb) {
    cb(null, file.fieldname + '-' + Date.now() + path.extname(file.originalname)) // File name
  }
});

const upload = multer({ storage: storage });
const {
  testotp,
  userProfile,
  ProfileUpdate,
  signIn,
  signUp,
  changepassword,
  uplodeimage,
  list_user,
  reporterlist
  
} = require("../controller/user.controller");

router.post("/login", signIn);
router.put('/change_password/:userId', changepassword);
router.get('/profile/:userId', userProfile)
router.get('/list', list_user)
router.put('/updateprofile/:userId', ProfileUpdate);
router.post("/signup", signUp);
router.post("/testotp", testotp);
router.delete('/reporterlist/:id', reporterlist);
router.put("/updateProfilePic/:userId", upload.single('image'),  uplodeimage);



module.exports = router;
