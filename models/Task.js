const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
  {
    titre: {
      type: String,
      required: [true, "Le titre est requis"],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    statut: {
      type: String,
      enum: ["à faire", "en cours", "terminé"],
      default: "à faire",
    },
    priorite: {
      type: String,
      enum: ["basse", "moyenne", "haute"],
      default: "moyenne",
    },
    dateEcheance: {
      type: Date,
      default: null,
    },
    utilisateur: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "L'utilisateur est requis"],
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Task", taskSchema);
