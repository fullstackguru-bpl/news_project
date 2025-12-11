const express = require("express");

const multer  = require('multer');
const path = require('path');
const router = express.Router();

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/new/') // Uploads directory
  },
  filename: function (req, file, cb) {
    cb(null, file.fieldname + '-' + Date.now() + path.extname(file.originalname)) // File name
  }
});

const upload = multer({ storage: storage });
const {getMovie, getMoviedetails,createMovie,updateMovie,deleteMovie,insertMovie}=require("../controller/movie.controller");
router.get("/list", getMovie);
router.get("/detail/:id",getMoviedetails);
router.post("/add", upload.single("image"),createMovie);
router.put("/update/:id",updateMovie);
router.delete("/delete/:id",deleteMovie);
router.post("/addmovie", upload.single("movie"),insertMovie)
router.get("/ping", (req, res) => {
  res.send("movi router working ✅");
});

module.exports=router;