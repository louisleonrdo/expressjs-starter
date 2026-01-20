const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { authenticate, authorize } = require('../middlewares/authMiddleware');
const { validateRegister, validateLogin, validateUpdate } = require('../validations/userValidation');

// Public routes
router.post('/register', validateRegister, userController.register);
router.post('/login', validateLogin, userController.login);

// Protected routes
router.get('/profile', authenticate, userController.getProfile);

// Admin routes
router.get('/', authenticate, authorize('admin'), userController.getAll);
router.get('/:id', authenticate, authorize('admin'), userController.getById);
router.put('/:id', authenticate, authorize('admin'), validateUpdate, userController.update);
router.delete('/:id', authenticate, authorize('admin'), userController.remove);

module.exports = router;
