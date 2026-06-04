const express = require("express");
const user = require("./user");
const router = express.Router();
const authMiddleware = require("../../middleware/auth");

router.get("/", user.readUser);
router.get("/:id", authMiddleware, user.readUserbyId);
router.get("/:email", user.readUserbyEmail);
router.get("/todos", user.getAllTodosUser);
router.put("/:id", user.updateUser);
router.delete("/:id", user.deleteUser);

module.exports = router;
