const mongoose = require("mongoose");
mongoose
  .connect(process.env.CONNECTION_STRING)
  .then(() => {
    console.log("db connected successfully");
  })
  .catch((err) => {
    console.log("Error :", err);
  });
