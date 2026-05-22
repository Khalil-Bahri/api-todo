const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");

// GET all users
exports.getUsers = asyncHandler(async (req, res) => {
  const users = await User.find().select("-motDePasse -__v");

  res.status(200).json({
    success: true,
    count: users.length,
    data: users,
  });
});

// GET one user by ID
exports.getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select("-motDePasse -__v");

  if (!user) {
    return res.status(404).json({
      success: false,
      error: "Utilisateur introuvable",
    });
  }

  res.status(200).json({
    success: true,
    data: user,
  });
});

// POST create user
exports.createUser = asyncHandler(async (req, res) => {
  const user = await User.create(req.body);

  // Don't return password
  const userResponse = {
    _id: user._id,
    nom: user.nom,
    email: user.email,
    createdAt: user.createdAt,
  };

  res.status(201).json({
    success: true,
    data: userResponse,
  });
});
