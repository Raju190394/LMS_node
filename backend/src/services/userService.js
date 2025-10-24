const userRepo = require('../repositories/userRepository');
const bcrypt = require('bcryptjs');
const { User } = require('../models');

module.exports = {
  createUser: async (payload) => {
    const hashed = await bcrypt.hash(payload.password, 10);
    payload.password = hashed;
    return userRepo.create(payload);
  },
  getUsers: (opts) => userRepo.findAll(opts),
  updateUser: async (id, payload) => {
    if (payload.password) payload.password = await bcrypt.hash(payload.password, 10);
    await userRepo.update(id, payload);
    return userRepo.findById(id);
  },
  comparePassword : async (plain, hashed) => {
    return await bcrypt.compare(plain, hashed);
  },
  getUserByEmail: async (email) => {
    return User.findOne({ where: { email } });
  },
  deleteUser: (id) => userRepo.delete(id),
};
