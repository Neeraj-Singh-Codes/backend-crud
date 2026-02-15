const User = require("../db/schema");


const getUser = async (req, res) => {
try{
  const result = await User.find();
  res.status(200).json(result);
}catch(ex){
    console.log(ex.message)
}
};

const getUserbyId = async (req, res) => {
  const result = await User.findById(req.params.id);
  res.status(200).json(result);
};

const addUser = async (req, res) => {
  const userData = {
    username: req.body.username,
    age: req.body.age,
  };

  const newUser = new User(userData);
  await newUser.save();
  res.send(newUser);
};

const updateUser = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return;

  const { username, age } = req.body;
  user.username = username;
  user.age = age;
  await user.save();
  res.send(user);
};

const deleteUser = async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) return;

  res.status(200).json({ message: "User Deleted Succesfully" });
  console.log("User Deleted");
}

module.exports = { getUser, getUserbyId, addUser, updateUser, deleteUser};
