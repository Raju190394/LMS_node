const User = require('../models/user');
const bcrypt = require('bcryptjs'); // 


// GET all users
exports.list = async (req, res) => {
  const users = await User.findAll({ attributes: { exclude: ['password'] } });
  res.json({ data: users });
};

// CREATE user
exports.create = async (req, res) => {
  const { name, email, password, role } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hashedPassword, role });
  res.json({ data: user });
};

// UPDATE user
exports.update = async (req, res) => {
  const { id } = req.params;
  const { name, email, role } = req.body;
  await User.update({ name, email, role }, { where: { id } });
  res.json({ message: 'User updated' });
};

// DELETE user
exports.delete = async (req, res) => {
  const { id } = req.params;
  await User.destroy({ where: { id } });
  res.json({ message: 'User deleted' });
};
