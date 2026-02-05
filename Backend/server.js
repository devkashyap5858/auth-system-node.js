require("dotenv").config()
const app = require('./src/app.js');
const connectToDB = require("./src/config/db.js")

app.listen(3000,()=>{
  console.log("Server is running at port => 3000");
  connectToDB()
})