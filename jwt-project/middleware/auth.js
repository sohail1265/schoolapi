const jwt = require("jsonwebtoken");
var mongoose = require('mongoose');

//Set up default mongoose connection
var mongoDB = 'mongodb://localhost:27017/sohail_db';
mongoose.connect(mongoDB, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('Connection to DB successful'));

//Get the default connection
var db = mongoose.connection;
const config = process.env;


const verifyToken = (req, res, next) => {
  console.log(req.headers["authorization"])
  const token =
    req.body.token || req.query.token || req.headers["authorization"].split(" ")[1];

  if (!token) {
    return res.status(403).send("A token is required for authentication");
  }
  try {
    const decoded = jwt.verify(token, config.TOKEN_KEY);
    req.user = decoded;
  } catch (err) {
    return res.status(401).send("Invalid Token");
  }
  return next();
};

module.exports = verifyToken;