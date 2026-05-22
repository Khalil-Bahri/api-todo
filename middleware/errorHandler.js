const errorHandler = (err, req, res, next) => {
  console.error(err);

  if (err.name === "ValidationError") {
    const errors = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({
      success: false,
      error: "Erreur de validation",
      details: errors,
    });
  }

  if (err.name === "CastError") {
    return res.status(404).json({
      success: false,
      error: "Ressource introuvable",
    });
  }

  if (err.code === 11000) {
    return res.status(400).json({
      success: false,
      error: "Email déjà utilisé",
    });
  }

  res.status(err.statusCode || 500).json({
    success: false,
    error: err.message || "Erreur serveur",
  });
};

module.exports = errorHandler;
