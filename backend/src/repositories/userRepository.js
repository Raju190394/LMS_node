const { User } = require('../models');
module.exports = {
  findById: (id) => User.findByPk(id),
  findAll: (query) => User.findAll(query),
  create: (data) => User.create(data),
  update: (id, data) => User.update(data, { where: { id }, returning: true }),
  delete: (id) => User.destroy({ where: { id } }),
};
