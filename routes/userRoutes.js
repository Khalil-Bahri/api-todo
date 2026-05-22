const express = require("express");
const router = express.Router();

const {
  getUsers,
  getUserById,
  createUser,
} = require("../controllers/userController");

const { validateUser, checkValidation } = require("../middleware/validator");

router.route("/").get(getUsers).post(validateUser, checkValidation, createUser);

router.route("/:id").get(getUserById);

module.exports = router;
