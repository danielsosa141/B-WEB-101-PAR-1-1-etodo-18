const path = require("path");
const dotenv = require("dotenv").config({
  path: path.resolve(__dirname, "../../.env"),
});
const express = require("express");
const cors = require("cors");
const app = express();
const port = 5000;
const authMiddleware = require("./middleware/auth");
const notFoundMid = require("./middleware/notFound");
const authRoutes = require("./routes/auth/auth.routes");
const todosRoutes = require("./routes/todos/todos.routes");
const usersRoutes = require("./routes/user/users.routes");

//CORS
app.use(
  cors({
    origin: "http://localhost:4200",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeader: [
      "Origin",
      "X-Requested-With",
      "Content-Type",
      "Accept",
      "Authorization",
    ],
  })
);

//Read JSON
app.use(express.json());

//Publiques routes

app.use("/auth", authRoutes);

//Auth Middleware
app.use(authMiddleware);

//Private routes
app.use("/users", usersRoutes);
app.use("/todos", authMiddleware, todosRoutes);

//Not found 404
app.use(notFoundMid);

//Central err handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Sommething went wrong" });
});

//Port connexion
app.listen(port, "0.0.0.0", () => {
  console.log("server is online ! ");
});

module.exports = app;
