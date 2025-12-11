const express = require("express");

const router = express.Router();

const {
    list_category,
  create_category,
  update_category,
  delete_category,


} = require("../controller/category.controller");


router.get('/api/list_category', list_category);
router.post('/api/create_category', create_category);
router.patch('/api/update_category/:id', update_category);
router.delete('/api/delete_category/:id', delete_category);

module.exports = router;
