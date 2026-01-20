const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const userModel = require('../models/userModel');

const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN }
  );
};

const register = async (data) => {
  const existingUser = await userModel.findByEmail(data.email);
  if (existingUser) {
    throw { statusCode: 400, message: 'Email already registered' };
  }

  const hashedPassword = await bcrypt.hash(data.password, 10);
  const user = await userModel.create({ ...data, password: hashedPassword });
  const token = generateToken(user);

  return { user, token };
};

const login = async (email, password) => {
  const user = await userModel.findByEmail(email);
  if (!user) {
    throw { statusCode: 401, message: 'Invalid email or password' };
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw { statusCode: 401, message: 'Invalid email or password' };
  }

  const token = generateToken(user);
  const { password: _, ...userWithoutPassword } = user;

  return { user: userWithoutPassword, token };
};

const getAll = async (query) => {
  return userModel.findAll(query);
};

const getById = async (id) => {
  const user = await userModel.findById(id);
  if (!user) {
    throw { statusCode: 404, message: 'User not found' };
  }
  return user;
};

const update = async (id, data) => {
  const user = await userModel.findById(id);
  if (!user) {
    throw { statusCode: 404, message: 'User not found' };
  }

  if (data.email && data.email !== user.email) {
    const existingUser = await userModel.findByEmail(data.email);
    if (existingUser) {
      throw { statusCode: 400, message: 'Email already in use' };
    }
  }

  if (data.password) {
    data.password = await bcrypt.hash(data.password, 10);
  }

  return userModel.update(id, data);
};

const remove = async (id) => {
  const user = await userModel.findById(id);
  if (!user) {
    throw { statusCode: 404, message: 'User not found' };
  }

  return userModel.remove(id);
};

module.exports = {
  register,
  login,
  getAll,
  getById,
  update,
  remove,
};
