const mongoose = require("mongoose");
const validator = require("validator");
const { isValidNumber, parsePhoneNumber } = require('libphonenumber-js');

const userSchema = new mongoose.Schema(
  {
    name:{
      type:String,
      required: true
    },
    phoneNumber: {
      type: String,
      require: true,
      unique: true,
      validate: {
        validator: function (v) {
          return validator.isMobilePhone(v, "any", { strictMode: false });
        },
        message: (props) => `${props.value} is not a valid phone number!`,
      },
    },
    emailId: {
      type: String,
      trim: true,
      validate: {
        validator: function (value) {
          return /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/.test(
            value
          );
        },
        message: "Invalid email format",
      },
    },
    password: {
      type: String,
      default: ''
    },
    userType: {
      type: String,
      enum: ['Reporter', 'Reader','Admin'],
      required: true
    },
    image: {
      type: String,
      default: ''
    },
    city: {
      type: String,
      default: ''
    },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

module.exports = User;







