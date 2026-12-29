const mongoose = require('mongoose');
const userModel = require('../models/user');// ייבוא של המודל של המוצרים
const bcrypt = require('bcrypt');
const saltRounds = 10;


module.exports = {

    getAll: (req, res) => {
        userModel.find().then((data) => {
            return res.status(200).json(data);

        })
    },
    getById: (req, res) => {
        const id = req.params.id;
        userModel.findOne({ userid: id }).then((data) => {
            return res.status(200).json(data);

        })

    },
    add: (req, res) => {
        req.body._id = new mongoose.Types.ObjectId();
        bcrypt.hash(req.body.pass, saltRounds).then((hashPass) => {
            req.body.pass=hashPass;
             userModel.create(req.body).then((data) => {
            //console.log(req.body);
            return res.status(200).json(data);

        })

            // hashFromDB=hashPass;
        }).catch((err) => {
            console.log(err);
        });

       
    },
    update: (req, res) => {
        const id = req.params.id;
        if(req.body.pass)
        {
            
        }
        userModel.updateOne({ userid: id }, req.body).then((data) => {
            //console.log(req.body);
            return res.status(200).json(data);

        })

    },
    delete: (req, res) => {
        const id = req.params.id;
        userModel.deleteOne({ userid: id }).then((data) => {
            //console.log(req.body);
            return res.status(200).json(data);

        })

    }

};