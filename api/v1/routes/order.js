const express = require('express');
const router = express.Router();
const orderController = require('../controllers/order');

router.get('/', orderController.getAll);
router.get('/:id', orderController.getById);
router.post('/', orderController.Add);
router.put('/:id', orderController.Update);
router.delete('/:id', orderController.Delete);

module.exports = router;