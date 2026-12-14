const express = require('express');
const router = express.Router();
const userController = require('../controllers/user');

router.get('/', userController.getAll);
router.get('/:id', userController.getById);
router.post('/', userController.Add);
router.put('/:id', userController.Update);
router.delete('/:id', userController.Delete);

module.exports = router;