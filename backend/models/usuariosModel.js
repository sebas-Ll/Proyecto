import mongoose from "mongoose";

const usuarioSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    rut: { type: String, required: true, unique: true },
    correo: { type: String, required: true, unique: true },
    telefono: { type: String },
    direccion: { type: String },
    tipo: { type: String, enum: ["Estudiante", "Profesor", "Funcionario", "Administrador"], default: "Estudiante" },
    fechaRegistro: { type: Date, default: Date.now },
});

export const Usuario = mongoose.model("Usuario", usuarioSchema);
