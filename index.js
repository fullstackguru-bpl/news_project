require("dotenv").config();
console.log(process.env.PORT);

const express = require("express");
const bodyParser = require("body-parser");
const mongoDB = require("./src/Db/dbconfig");
const app = express();
const cors = require('cors');

// app.use(cors());

const corsOptions = {
  origin: 'http://localhost:3000',
  credentials: true, 
  exposedHeaders: ['x-auth-token'], 
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  allowedHeaders: ['Content-Type', 'Authorization'], 
};

app.use(cors(corsOptions));

app.use(bodyParser.json());

const PORT = process.env.PORT;

const userRoutes = require("./src/routes/user.routes");
app.use("/user", userRoutes);

mongoDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`server is running on ${PORT}`);
    });
  })
  .catch((err) => {
    console.log("mongodb connection error", err);
  });