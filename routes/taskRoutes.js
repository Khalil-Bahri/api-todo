const express = require("express");
const router = express.Router();

const {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  getTasksByUser,
  getStats,
} = require("../controllers/taskController");

const { validateTask, checkValidation } = require("../middleware/validator");

router.get("/stats", getStats);
router.get("/user/:userId", getTasksByUser);

router.route("/").get(getTasks).post(validateTask, checkValidation, createTask);

router
  .route("/:id")
  .get(getTaskById)
  .put(validateTask, checkValidation, updateTask)
  .delete(deleteTask);

module.exports = router;
