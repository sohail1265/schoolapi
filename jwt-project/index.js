require("dotenv").config();
const http = require("http");
const app = require("./app");
const server = http.createServer(app);

const port = process.env.API_PORT;
console.log(port)
// server listening 
server.listen(4001, () => {
  console.log(`Server running on port ${port}`);
});