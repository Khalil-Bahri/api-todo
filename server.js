require("dotenv").config();
const express = require("express");
const connectDB = require("./config/database");
const errorHandler = require("./middleware/errorHandler");
const userRoutes = require("./routes/userRoutes");
const taskRoutes = require("./routes/taskRoutes");

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get("/", (req, res) => {
  res.json({
    message: "Bienvenue sur l'API Todo",
    endpoints: {
      users: "/api/users",
      tasks: "/api/tasks",
    },
  });
});

app.use("/api/users", userRoutes);
app.use("/api/tasks", taskRoutes);

// Error handler
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur le port ${PORT}`);
});
