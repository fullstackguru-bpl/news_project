const Article = require('../model/article.model'); 


//app.get('/api/articles', async (req, res) => {
const list_articles = async (req, res) => {
  try {
    const articles = await Article.find();
    res.json(articles);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get a single article by ID
//app.get('/api/articles/:id', async (req, res) => {
  const detail_articles = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);
    if (article == null) {
      return res.status(404).json({ message: 'Article not found' });
    }
    res.json(article);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
// Create a new article
//app.post('/api/articles', async (req, res) => {
  const create_articles = async (req, res) => {
    try {
      const { title, content, author, tags, categories } = req.body;
      const parsedCategories = JSON.parse(categories);
      const newArticle = new Article({
          title,
          content,
          author,
          tags,
          categories: parsedCategories,
          image: req.file ? req.file.path : null // Handle file upload if applicable
      });
      console.log(newArticle);
      const savedArticle = await newArticle.save();
      
      console.log(savedArticle);
      res.status(201).json(savedArticle);
  } catch (error) {
      if (error.name === 'ValidationError') {
          const errors = Object.values(error.errors).map(err => err.message);
          res.status(400).json({ errors });
      } else {
          res.status(500).send('Internal Server Error');
      }
  }
 
};


 const update_articles3 = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);
    if (article == null) {
      return res.status(404).json({ message: 'Article not found' });
    }

    if (req.body.title != null) {
      article.title = req.body.title;
    }
    if (req.body.content != null) {
      article.content = req.body.content;
    }
    if (req.body.author != null) {
      article.author = req.body.author;
    }
    if (req.body.category != null) {
      article.category = req.body.category;
    }
    if (req.body.tags != null) {
      article.tags = req.body.tags;
    }

    const updatedArticle = await article.save();
    res.json(updatedArticle);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const update_articles = async (req, res) => {
  try {
    const articleId = req.params.id;

    // Find existing article
    const article = await Article.findById(articleId);

    if (!article) {
      return res.status(404).json({ message: "Article not found" });
    }

    // Extract fields from body
    const { title, content, author, tags, categories } = req.body;

    // Parse categories if sent as string
    let parsedCategories = article.categories; // default old categories
    if (categories) {
      try {
        parsedCategories = typeof categories === "string"
          ? JSON.parse(categories)
          : categories;
      } catch (err) {
        return res.status(400).json({ message: "Invalid categories format" });
      }
    }

    // Update fields only if present
    if (title) article.title = title;
    if (content) article.content = content;
    if (author) article.author = author;
    if (tags) article.tags = tags;
    if (parsedCategories) article.categories = parsedCategories;

    // Update image only if new file uploaded
    if (req.file) {
      article.image = req.file.path;
    }

    // Save updated article
    const updatedArticle = await article.save();

    return res.status(200).json({
      message: "Article updated successfully",
      data: updatedArticle
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Error updating article",
      error: error.message
    });
  }
};





// Delete an article
//app.delete('/api/articles/:id', async (req, res) => {
const delete_articles3 = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);
    if (article == null) {
      return res.status(404).json({ message: 'Article not found' });
    }

    await article.remove();
    res.json({ message: 'Article deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
  
};

const delete_articles = async (req, res) => {
  try {
    const articleId = req.params.id;

    const deletedArticle = await Article.findByIdAndDelete(articleId);

    if (!deletedArticle) {
      return res.status(404).json({ message: 'Article not found' });
    }

    return res.status(200).json({
      message: 'Article deleted successfully',
      deleted: deletedArticle
    });

  } catch (err) {
    return res.status(500).json({ 
      message: 'Internal Server Error', 
      error: err.message 
    });
  }
};


const category_articles = async (req, res) => {
  const { category } = req.params;

    try {
        const articles = await Article.find({ categories: category });
        res.status(200).json(articles);
    } catch (error) {
        res.status(500).send('Internal Server Error');
    }
  
};


module.exports = {
  list_articles,
  detail_articles,
  create_articles,
  update_articles,
  delete_articles,
  category_articles
};




