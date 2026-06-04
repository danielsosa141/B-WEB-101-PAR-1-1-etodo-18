const userQuery = require("./../user/user.query");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

async function createUser(req, res, next) {
  try {
    const { name, firstname, email, password } = req.body;
    if (!name || !firstname || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const emailReg = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailReg.test(email)) {
      return res.status(400).json({ message: "Invalid email" });
    }
    const existUser = await userQuery.readUserbyEmail(email);
    if (existUser) {
      return res.status(409).json({ message: "Email already exists" });
    }
    const passwordHashed = await bcrypt.hash(password, 10);

    const userId = await userQuery.createUser({
      name,
      firstname,
      email,
      password: passwordHashed,
    });
    res.status(201).json({ message: "User created with success" });
  } catch (err) {
    next(err);
  }
}

async function loginUser(req, res, next) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const userdb = await userQuery.readUserbyEmail(email);
    if (!userdb) {
      return res.status(401).json({ message: "Invalid login" });
    }
    const truePassword = await bcrypt.compare(password, userdb.password);
    if (!truePassword) {
      return res.status(401).json({ message: "Invalid login" });
    }
    const token = jwt.sign(
      {
        user_id: userdb.id,
        email: userdb.email,
      },
      process.env.JWT_PASS,
      { expiresIn: "24h" }
    );
    return res.status(200).json({ message: "Login successful", token });
  } catch (err) {
    next(err);
  }
}

module.exports = { loginUser, createUser };
