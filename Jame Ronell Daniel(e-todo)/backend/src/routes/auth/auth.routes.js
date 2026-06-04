const express = require("express");
const auth = require("./auth");
const router = express.Router();

router.post("/register", auth.createUser);
router.post("/login", auth.loginUser);

module.exports = router;
