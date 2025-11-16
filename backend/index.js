import app from "./app.js";
import { connectDB } from "./db.js";

const startServer = async () => {
  try {
    await connectDB();
    app.listen(4000, () => {
      console.log("Servidor corriendo en http://localhost:4000");
    });
  } catch (error) {
    console.error("Error al iniciar el servidor:", error);
  }
};

startServer();

