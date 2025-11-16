import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/BibliotecaBEC");
    console.log("Conectado a la base de datos BibliotecaBEC");
  } catch (error) {
    console.error("error al conectar la base de datos:", error);
  }
};
