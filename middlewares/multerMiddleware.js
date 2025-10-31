const multer = require("multer");
const path = require("path");
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, "../uploads"));
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = `img-${Date.now()}-${file.originalname}`;
    cb(null, uniqueSuffix);
  },
});

function fileFilter(req, file, cb) {
  if (
    file.mimetype == "image/jpg" ||
    file.mimetype == "image/jpeg" ||
    file.mimetype == "image/png"
  ) {
    cb(null, true);
  } else {
    cb(new Error("Only jpg and png"), false);
  }
}
const multerConfig = multer({ storage, fileFilter });
module.exports = multerConfig;
