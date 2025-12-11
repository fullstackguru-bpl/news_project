const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const articleSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  content: {
    type: String,
    required: true,
  },

  categories: [String], 

  image: { type: String },
   
  author: {
    type: String,
    required: true,
  },
  datePublished: {
    type: Date,
    default: Date.now,
  },
  tags: {  type: String},
  language: {
    type: String,
    default: 'Hindi',
  },
  views: {
    type: Number,
    default: 0,
  },
  comments: [{
    user: String,
    comment: String,
    date: {
      type: Date,
      default: Date.now,
    },
  }],
});

const Article = mongoose.model('Article', articleSchema);

module.exports = Article;
