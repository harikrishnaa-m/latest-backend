const authors = require("../models/authorModel");
exports.createAuthor = async (req, res) => {
  const { name } = req.body;

  const uploadedImages = req.files.map((file) => file.filename);
  try {
    const existingAuthor = await authors.findOne({ name });
    if (existingAuthor) {
      res.status(400).json("Author already exist");
    } else {
      const newAuthor = new authors({ name, uploadedImages });
      await newAuthor.save();
      res.status(200).json(newAuthor);
    }
  } catch (err) {
    res.status(500).json(err);
  }
};
