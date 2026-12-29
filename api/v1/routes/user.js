const express=require('express');
const router=express.Router();
const userController=require('../controllers/user');

router.get('/',userController.getAll);
router.get('/:id',userController.getById);
router.post('/',userController.add);
router.put('/:id',userController.update);
router.delete('/:id',userController.delete);
router.post('/login',userController.login);
module.exports=router;