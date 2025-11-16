import mongoose from "mongoose";

const libroSchema = new mongoose.Schema({
    titulo: { type: String, required: true, trim: true },
    autor: { type: String, required: true, trim: true },
    año: { type: Number, required: true },
    genero: { type: String, required: true },
    formato: { type: String, enum: ["fisico", "digital"], required: true },
    cantidad: { type: Number, required: true },
    descripcion: { type: String, default: "" },
}, { timestamps: true });

export default mongoose.model("Libro", libroSchema);
