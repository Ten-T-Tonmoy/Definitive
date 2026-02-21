import mongoose from "mongoose";

const connectDataBase = async () => {
  try {
    const connectionData = await mongoose.connect(process.env.MONGO_URI);
    console.log(`Database MDB Connected: ${connectionData.connection.host}`);
  } catch (e) {
    console.error(`Error: ${e.message}`);
    process.exit(1);
  }
};

export default connectDataBase;
