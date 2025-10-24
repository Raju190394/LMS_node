const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { authenticate } = require('../middlewares/auth');
const { authorize } = require('../middlewares/roles');

router.get('/', authenticate, authorize(['admin', 'user']), userController.list);
router.post('/', authenticate, authorize(['admin']), userController.create);
router.put('/:id', authenticate, authorize(['admin']), userController.update);
router.delete('/:id', authenticate, authorize(['admin']), userController.delete);

module.exports = router;
