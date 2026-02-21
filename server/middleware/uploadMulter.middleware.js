import multer from "multer";
import path from "path";

//---------------storage-------------
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + "-" + unique + path.extname(file.originalname));
  },
});

//---------------filter-------------

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif|webp/;
  const extname = allowedTypes.test(
    path.extname(file.originalname).toLowerCase(),
  );
  const mimetype = allowedTypes.test(file.mimetype);

  if (extname && mimetype) {
    cb(null, true);
  } else {
    cb(new Error("Up an img kindly"), false);
  }
};

//-----------!!! uploader !!! -----------------------

export const upload = multer({
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 }, //10mb
  //   fileFilter: fileFilter,
});
