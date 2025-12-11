const mongoose = require("mongoose");

 //const collectionUrl =
 // process.env.MONGODB_URL + process.env.DB_NAME 

 const collectionUrl = process.env.MONGODB_URL 

const mongoDB = async () => {
  try {
    await mongoose.connect(collectionUrl);
    console.log("connected to db");
  } catch (err) {
    console.log("connection error", err);
    process.exit(1);
  }
};
module.exports = mongoDB;
