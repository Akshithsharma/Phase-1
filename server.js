
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const morgan = require("morgan");
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const todoRoutes = require("./routes/todoRoutes");

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Routes
app.use("/api/v1/user", userRoutes);
app.use("/api/v1/todos", todoRoutes);

// Start Server
const PORT = process.env.PORT || 8080;
connectDB();

app.listen(PORT, () => {
  console.log(`Node Server Running on ${process.env.NODE_ENV} mode on Port no ${PORT}`);
});
