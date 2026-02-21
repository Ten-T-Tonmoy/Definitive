import express from "express";
import dotenv from "dotenv";
import connectDataBase from "./config/db.config.js";
import cors from "cors";

dotenv.config();
connectDataBase();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//----------------routes------------------
import AuthRouter from "./routes/auth.routes.js";
import UploadRouter from "./routes/upload.routes.js";

app.use("/api/auth", AuthRouter);
app.use("/api/upload", UploadRouter);

app.get("/test", (req, res) => {
  res.status(200).json({
    message: "Ofc the server is running ",
  });
});

//----------------------- stat check!?--------------
app.use((err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode);
  res.json({
    message: err.message,
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});
