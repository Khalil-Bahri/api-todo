const { body, validationResult } = require("express-validator");

// User validation
exports.validateUser = [
  body("nom").trim().notEmpty().withMessage("Le nom est requis"),

  body("email")
    .trim()
    .notEmpty()
    .withMessage("L'email est requis")
    .isEmail()
    .withMessage("Email invalide")
    .normalizeEmail(),

  body("motDePasse").isLength({ min: 6 }).withMessage("Minimum 6 caractères"),
];

// Task validation
exports.validateTask = [
  body("titre").trim().notEmpty().withMessage("Le titre est requis"),

  body("statut")
    .optional()
    .isIn(["à faire", "en cours", "terminé"])
    .withMessage("Statut invalide"),

  body("priorite")
    .optional()
    .isIn(["basse", "moyenne", "haute"])
    .withMessage("Priorité invalide"),

  body("dateEcheance").optional().isISO8601().withMessage("Date invalide"),

  body("utilisateur").notEmpty().withMessage("L'utilisateur est requis"),
];

// Check validation result
exports.checkValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array(),
    });
  }
  next();
};
