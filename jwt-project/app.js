require("dotenv").config();
// require("./config/database").connect();
const express = require("express");
const bcrypt=require("bcrypt")
var mongoose = require('mongoose');
const jwt=require("jsonwebtoken")

//Set up default mongoose connection
var mongoDB = 'mongodb://localhost:27017/sohail_db';
mongoose.connect(mongoDB, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('Connection to DB successful'));

//Get the default connection
var db = mongoose.connection;
const app = express();

app.use(express.json());

// Logic goes here
// importing user context
const User = require("./model/user");
const Student = require('./model/students');

// Register
app.post("/register", async (req, res) => {
// our register logic goes here..
try {
  // Get user input
  const { first_name, last_name, email, password } = req.body;

  // Validate user input
  if (!(email && password && first_name && last_name)) {
    res.status(400).send("All input is required");
  }

  // check if user already exist
  // Validate if user exist in our database
  console.log(email)
  const oldUser = await User.findOne({email});
console.log("after")

  if (oldUser) {
    return res.status(409).send("User Already Exist. Please Login");
  }

  //Encrypt user password
  encryptedPassword = await bcrypt.hash(password, 10);

  // Create user in our database
  const user = await User.create({
    first_name,
    last_name,
    email: email.toLowerCase(), // sanitize: convert email to lowercase
    password: encryptedPassword,
  });

  // Create token
  const token = jwt.sign(
    { user_id: user._id, email },
    process.env.TOKEN_KEY,
    {
      expiresIn: "2h",
    }
  );
  // save user token
  user.token = token;

  // return new user
  res.status(201).json(user);
} catch (err) {
  console.log(err);
}
// Our register logic ends here
});

// Login
// app.post("/login", (req, res) => {
// // our login logic goes here
// });


const auth = require("./middleware/auth");
const students = require("./model/students");
app.post("/welcome", auth, (req, res) => {
  res.status(200).send("Welcome 🙌 ");
});

// puts Students;;;;;;;;;;;;;;;/
app.post('/studentsPut',auth, async (req, res, next) => {
  var std = new Students({
      rollno: req.body.rollno,
      name: req.body.name,
      fathername: req.body.fathername,
      class: req.body.class,
      group: req.body.group,
      address: req.body.address,
  })

  result = await std.save();
  res.send(result);
  
})
app.post("/login", async (req, res) => {

  // Our login logic starts here
  try {
    // Get user input
    const { email, password } = req.body;

    // Validate user input
    if (!(email && password)) {
      res.status(400).send("All input is required");
    }
    // Validate if user exist in our database
    const user = await User.findOne({ email });

    if (user && (await bcrypt.compare(password, user.password))) {
      // Create token
      const token = jwt.sign(
        { user_id: user._id, email },
        process.env.TOKEN_KEY,
        {
          expiresIn: "2h",
        }
      );

      // save user token
      user.token = token;

      // user
      res.status(200).json(user);
    }
    res.status(400).send("Invalid Credentials");
  } catch (err) {
    console.log(err);
  }
  // Our register logic ends here
});


module.exports = app;