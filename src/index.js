const express = require("express");
const User = require("../db/schema");
const {getUser, getUserbyId, addUser, updateUser, deleteUser} = require('../routes/getUser')
const app = express();

app.use(express.json());


app.get("/user", getUser );
app.get("/user/:id", getUserbyId );
app.post("/user", addUser);
app.put("/user/:id",updateUser);
app.delete("/user/:id", deleteUser );

module.exports = app;
