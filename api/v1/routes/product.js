const express=require('express');
const router=express.Router();
const productController=require('../controllers/product')

router.get('/',productController.getAll);
router.get('/:id',productController.getById);
router.post('/',productController.Add);
router.put('/:id',productController.Update);
router.delete('/:id',productController.Delete);

module.exports=router;