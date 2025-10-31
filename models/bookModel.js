const mongoose = require("mongoose");
const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  cover: { type: String, required: true },
  price: { type: Number, required: true },
  seller: { type: String, required: true },
  buyer: { type: String },
  status: { type: String, default: "Unsold" },
});
module.exports = mongoose.model("books", bookSchema);
