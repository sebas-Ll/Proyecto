import mongoose from "mongoose";

const prestamoSalaSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  rut: { type: String, required: true },
  email: { type: String, required: true },
  fecha: { type: String, required: true }, // formato YYYY-MM-DD
  hora: { type: String, required: true },
  sala: { type: String, required: true },
  personas: { type: Number, required: true, min: 1, max: 10 },
  estado: { 
    type: String, 
    enum: ["pendiente", "aprobado", "rechazado"], 
    default: "pendiente" 
  },
  fechaSolicitud: { type: Date, default: Date.now }
});

export const PrestamoSala = mongoose.model("PrestamoSala", prestamoSalaSchema);
