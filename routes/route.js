const express = require("express");
const route = new express.Router();
const userController = require("../controllers/userController");
const jwtMiddleware = require("../middlewares/jwtMiddleware");
const multerMiddleware = require("../middlewares/multerMiddleware");
const bookController = require("../controllers/bookController");
const authorController = require("../controllers/authorController");
//define routes here
route.post("/api/register", userController.addUser);
route.post("/api/login", userController.login);
route.post(
  "/api/addbook",
  jwtMiddleware,
  multerMiddleware.single("cover"),
  bookController.addBook
);
route.post(
  "/api/addAuthor",
  jwtMiddleware,
  multerMiddleware.array("uploadedImages", 3),
  authorController.createAuthor
);
route.get("/api/allBooks", bookController.getBooks);
route.get("/api/getABook/:id", bookController.getABook);
route.post("/api/makepayment", jwtMiddleware, bookController.makepayment);

module.exports = route;
