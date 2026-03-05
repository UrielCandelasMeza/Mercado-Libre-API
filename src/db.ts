import mongoose from "mongoose";

const MONGO_DB = process.env.MONGO_DB ?? "";

export default async function connectDB() {
  try {
    await mongoose.connect(MONGO_DB);
    console.log(">> Conectado a la base de datos");
  } catch (error: unknown) {
    if (error instanceof Error) {
      throw new Error(`An error has ocurred: ${error.message}`);
    }
    console.log(error);
    throw new Error("Unknown error");
  }
}
