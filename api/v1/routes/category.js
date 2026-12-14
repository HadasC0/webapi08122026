const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/category');

router.get('/', categoryController.getAll);
router.get('/:id', categoryController.getById);
router.post('/', categoryController.Add);
router.put('/:id', categoryController.Update);
router.delete('/:id', categoryController.Delete);

module.exports = router;