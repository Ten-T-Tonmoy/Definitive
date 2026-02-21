import cloudinary from "../config/cloudinary.config.js";
import fs from "fs";

//------------single uploader--------------------

export const uploadSingleImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "File not found to upload!?" });

      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: "images",
        resource_type: "auto",
      });
      fs.unlinkSync(req.file.path);

      res.status(200).json({
        success: true,
        message: "Image upload done",
        data: {
          url: result.secure_url,
          cloudinaryId: result.public_id,
        },
      });
    }
  } catch (e) {
    if (req.file) {
      fs.unlinkSync(req.file.path);
      // existent
    }
    res.status(500).json({ message: error.message });
  }
};

//------------------------single deleter --------------------

export const deleteSingleImage = async (req, res) => {
  try {
    // ps check frontend!!
    const { cloudinaryId } = req.body;

    await cloudinary.uploader.destroy(cloudinaryId);

    res.status(200).json({
      success: true,
      message: "Image deleted ",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
