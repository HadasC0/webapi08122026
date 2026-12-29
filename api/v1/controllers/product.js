const mongoose=require('mongoose');
const productModel=require('../models/product');// ייבוא של המודל של המוצרים
module.exports={
 
    getAll:(req,res)=>{
        productModel.find().then((data)=>{
            return res.status(200).json(data);
            
    })
},
    getById:(req,res)=>{
        const id=req.params.id;
        productModel.findOne({pid:id}).then((data)=>{
            return res.status(200).json(data);
            
    })

    },
    add:(req,res)=>{
        req.body._id=new mongoose.Types.ObjectId();
       productModel.create(req.body).then((data)=>{
        //console.log(req.body);
            return res.status(200).json(data);
            
    })

    },
    update:(req,res)=>{
        const id=req.params.id;
       productModel.updateOne({pid:id},req.body).then((data)=>{
        //console.log(req.body);
            return res.status(200).json(data);
            
    })

    },
    delete:(req,res)=>{
          const id=req.params.id;
       productModel.deleteOne({pid:id}).then((data)=>{
        //console.log(req.body);
            return res.status(200).json(data);
            
    })

    }

};