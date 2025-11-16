const express = require("express");
const route = express.Router();
const {
  getUser,
  getUserId,
  DeleteUser,
  UpdateUser,
  createUser,
  userLogin,
} = require("../controller/userController");

route.get("/users", getUser);
route.get("/users/:id", getUserId);
route.patch("/users/:id", UpdateUser);
route.delete("/users/:id", DeleteUser);

route.post("/signup", createUser);
route.post("/signin", userLogin);
module.exports = route;