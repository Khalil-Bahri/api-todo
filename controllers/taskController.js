const Task = require("../models/Task");
const asyncHandler = require("../utils/asyncHandler");

// GET all tasks
exports.getTasks = asyncHandler(async (req, res) => {
  const { statut, priorite, sort } = req.query;
  const filter = {};

  if (statut) filter.statut = statut;
  if (priorite) filter.priorite = priorite;

  // Pagination
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  // Sorting
  let sortOption = { createdAt: -1 };
  if (sort === "dateEcheance") sortOption = { dateEcheance: 1 };
  if (sort === "priorite") sortOption = { priorite: -1 };

  const tasks = await Task.find(filter)
    .populate("utilisateur", "nom email")
    .sort(sortOption)
    .skip(skip)
    .limit(limit)
    .select("-__v");

  const total = await Task.countDocuments(filter);

  res.status(200).json({
    success: true,
    count: tasks.length,
    total: total,
    page: page,
    pages: Math.ceil(total / limit),
    data: tasks,
  });
});

// GET one task by ID
exports.getTaskById = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id)
    .populate("utilisateur", "nom email")
    .select("-__v");

  if (!task) {
    return res.status(404).json({
      success: false,
      error: "Tâche introuvable",
    });
  }

  res.status(200).json({
    success: true,
    data: task,
  });
});

// POST create task
exports.createTask = asyncHandler(async (req, res) => {
  const task = await Task.create(req.body);

  res.status(201).json({
    success: true,
    data: task,
  });
});

// PUT update task
exports.updateTask = asyncHandler(async (req, res) => {
  const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!task) {
    return res.status(404).json({
      success: false,
      error: "Tâche introuvable",
    });
  }

  res.status(200).json({
    success: true,
    data: task,
  });
});

// DELETE task
exports.deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);

  if (!task) {
    return res.status(404).json({
      success: false,
      error: "Tâche introuvable",
    });
  }

  res.status(200).json({
    success: true,
    data: {},
    message: "Tâche supprimée",
  });
});

// GET tasks by user ID
exports.getTasksByUser = asyncHandler(async (req, res) => {
  const tasks = await Task.find({ utilisateur: req.params.userId }).select(
    "-__v",
  );

  res.status(200).json({
    success: true,
    count: tasks.length,
    data: tasks,
  });
});

// GET statistics
exports.getStats = asyncHandler(async (req, res) => {
  const total = await Task.countDocuments();
  const aFaire = await Task.countDocuments({ statut: "à faire" });
  const enCours = await Task.countDocuments({ statut: "en cours" });
  const termine = await Task.countDocuments({ statut: "terminé" });
  const enRetard = await Task.countDocuments({
    dateEcheance: { $lt: new Date() },
    statut: { $ne: "terminé" },
  });

  res.status(200).json({
    success: true,
    data: {
      total,
      aFaire,
      enCours,
      termine,
      enRetard,
    },
  });
});
