import mongoose, { Mongoose } from "mongoose";
const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Please provide a title"],
      trim: true,
      maxlength: 100,
    },
    content: {
      type: String,
      required: [true, "Please provide content"],
    },
    image: {
      type: String,
    },
    cloudinaryId: {
      type: String,
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

export default Mongoose.mongoose("Post", postSchema);
