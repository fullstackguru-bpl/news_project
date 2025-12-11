require("dotenv").config();
console.log(process.env.PORT);

const express = require("express");
const multer = require('multer');
const bodyParser = require("body-parser");
const mongoDB = require("./src/Db/dbconfig");
const app = express();
const cors = require('cors');
const fs = require('fs');
const path = require('path');

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use(cors());

app.use(bodyParser.json());

const PORT = process.env.PORT||4000;


const articleRoutes = require("./src/routes/article.routes");
app.use("/article", articleRoutes);
const categoryRoutes = require("./src/routes/category.routes");
app.use("/category", categoryRoutes);
const userRoutes = require("./src/routes/user.routes");
app.use("/user", userRoutes);
const moviRoutes = require("./src/routes/movie.routes");
app.use("/movi", moviRoutes);

mongoDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`server is running on ${PORT}`);
    });
  })
  .catch((err) => {
    console.log("mongodb connection error", err);
  });