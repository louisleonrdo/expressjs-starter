const userService = require('../services/userService');
const response = require('../utils/responseHelper');

const register = async (req, res, next) => {
  try {
    const result = await userService.register(req.body);
    return response.success(res, result, 'User registered successfully', 201);
  } catch (err) {
    next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const result = await userService.login(email, password);
    return response.success(res, result, 'Login successful');
  } catch (err) {
    next(err);
  }
};

const getAll = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search = '' } = req.query;
    const result = await userService.getAll({
      page: parseInt(page),
      limit: parseInt(limit),
      search,
    });
    return response.paginate(res, result.data, result.pagination);
  } catch (err) {
    next(err);
  }
};

const getById = async (req, res, next) => {
  try {
    const user = await userService.getById(req.params.id);
    return response.success(res, user);
  } catch (err) {
    next(err);
  }
};

const getProfile = async (req, res, next) => {
  try {
    const user = await userService.getById(req.user.id);
    return response.success(res, user);
  } catch (err) {
    next(err);
  }
};

const update = async (req, res, next) => {
  try {
    const user = await userService.update(req.params.id, req.body);
    return response.success(res, user, 'User updated successfully');
  } catch (err) {
    next(err);
  }
};

const remove = async (req, res, next) => {
  try {
    await userService.remove(req.params.id);
    return response.success(res, null, 'User deleted successfully');
  } catch (err) {
    next(err);
  }
};

module.exports = {
  register,
  login,
  getAll,
  getById,
  getProfile,
  update,
  remove,
};
