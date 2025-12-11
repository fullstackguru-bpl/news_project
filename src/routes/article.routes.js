const express = require("express");

const multer  = require('multer');
const path = require('path');
const router = express.Router();

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/article/') // Uploads directory
  },
  filename: function (req, file, cb) {
    cb(null, file.fieldname + '-' + Date.now() + path.extname(file.originalname)) // File name
  }
});

const upload = multer({ storage: storage });
const {
    list_articles,
  detail_articles,
  create_articles,
  update_articles,
  delete_articles,
  category_articles


} = require("../controller/article.controller");


router.get('/api/articles', list_articles);
router.get('/api/articles/:id', detail_articles);
router.post('/api/articles',  upload.single('image'), create_articles);
//router.post('/api/articles/:id', upload.single('image'), update_articles);
router.patch('/api/articles/:id', upload.single('image'), update_articles);
router.delete('/api/articles/:id', delete_articles);
router.get('/api/articles/category/:category', category_articles);
module.exports = router;
