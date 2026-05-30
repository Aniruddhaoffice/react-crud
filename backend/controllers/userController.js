const db = require("../config/db");

exports.getUsers = (req, res) => {
  db.query("SELECT * FROM users", (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json(result);
  });
};

exports.createUser = (req, res) => {
  const { name, email, password } = req.body;

  const sql =
    "INSERT INTO users(name,email,password) VALUES(?,?,?)";

  db.query(
    sql,
    [name, email, password],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: "User Created",
      });
    }
  );
};

exports.updateUser = (req, res) => {
  const { id } = req.params;

  const { name, email } = req.body;

  const sql =
    "UPDATE users SET name=?, email=? WHERE id=?";

  db.query(
    sql,
    [name, email, id],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: "User Updated",
      });
    }
  );
};

exports.deleteUser = (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM users WHERE id=?",
    [id],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: "User Deleted",
      });
    }
  );
};