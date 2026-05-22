const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    nom: {
      type: String,
      required: [true, "Le nom est requis"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "L'email est requis"],
      unique: true,
      trim: true,
      lowercase: true,
    },
    motDePasse: {
      type: String,
      required: [true, "Le mot de passe est requis"],
      minlength: [6, "Minimum 6 caractères"],
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("User", userSchema);
