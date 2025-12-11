const Category = require('../model/category.model'); 


//app.get('/api/articles', async (req, res) => {
const list_category = async (req, res) => {
  try {
    const category = await Category.find();
    res.json(category);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get a single article by ID
//app.get('/api/articles/:id', async (req, res) => {
  const detail_category = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (category == null) {
      return res.status(404).json({ message: 'Article not found' });
    }
    res.json(category);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Create a new article
//app.post('/api/articles', async (req, res) => {
    const create_category = async (req, res) => {
  const category = new Category({
    name: req.body.name,
  });

  try {
    const newcategory = await category.save();
    res.status(201).json(newcategory);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Update an article
//app.patch('/api/articles/:id', async (req, res) => {
    const update_category = async (req, res) => {
  try {
    const category  = await Category.findById(req.params.id);
    if (category == null) {
      return res.status(404).json({ message: 'Category not found' });
    }

    if (req.body.title != null) {
        category.title = req.body.title;
    }
    if (req.body.content != null) {
        category.content = req.body.content;
    }
    if (req.body.author != null) {
        category.author = req.body.author;
    }
    if (req.body.category != null) {
        category.category = req.body.category;
    }
    if (req.body.tags != null) {
        category.tags = req.body.tags;
    }

    const updatedcategory = await category.save();
    res.json(updatedcategory);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Delete an article
//app.delete('/api/articles/:id', async (req, res) => {
const delete_category = async (req, res) => {
  try {
    const category  = await Category.findById(req.params.id);
    if (category  == null) {
      return res.status(404).json({ message: 'Category not found' });
    }

    await category.remove();
    res.json({ message: 'Category deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


module.exports = {
    list_category,
  create_category,
  update_category,
  delete_category
};




