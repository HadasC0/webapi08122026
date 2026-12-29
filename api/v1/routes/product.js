const express=require('express');
const router=express.Router();
const productController=require('../controllers/product');

router.get('/',productController.getAll);
router.get('/:id',productController.getById);
router.post('/',productController.add);
router.put('/:id',productController.update);
router.delete('/:id',productController.delete);

module.exports=router;