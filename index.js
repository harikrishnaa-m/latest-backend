require("dotenv").config();
const path = require("path");
//import express
const express = require("express");
//create an instance
const app = express();
//create port
const port = 3000;
//import route,cors,db
const db = require("./config/db");
const route = require("./routes/route");
const cors = require("cors");
//use route express.json and cors
app.use(cors());
app.use(express.json());
app.use(route);
app.use("/uploads", express.static(path.join(__dirname, "./uploads")));
app.get("/", (req, res) => {
  res.send("hello world");
});
app.listen(port, () => {
  console.log("Server running successfully on:", port);
});
