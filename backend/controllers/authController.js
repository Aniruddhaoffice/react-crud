const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    console.log("BODY:", req.body);

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const sql =
      "INSERT INTO users(name,email,password) VALUES(?,?,?)";

    db.query(
      sql,
      [name, email, hashPassword],
      (err, result) => {
        if (err) {
          console.log(err);

          return res.status(500).json(err);
        }

        res.json({
          message: "User Registered",
        });
      }
    );
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

exports.login = (req, res) => {
  res.send("Login Working");
};