const mongoose = require('mongoose');
const userModel = require('../models/user');// ייבוא של המודל של המוצרים
const bcrypt = require('bcrypt');
const jwt=require('jsonwebtoken');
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

    },
    login: (req, res) => {
        const user = req.body.user;
        const pass = req.body.pass;
        userModel.findOne({ user: user }).then((data) => {
            if (!data)
                return res.status(401).json({ msg: 'wrong user/pass' });

            const hashPass = data.pass; // או data.hashPass אם זה השם במודל
            const status = bcrypt.compareSync(pass, hashPass);
            if (!status)
                return res.status(401).json({ msg: 'wrong user/pass' });

            const token = jwt.sign({ uid: data.userid, user: user }, process.env.JWT_SECRET, { expiresIn: '1h' });
            return res.status(200).json({ msg: 'connected successfully', token: token });
        }).catch((err) => {
            return res.status(500).json({ msg: err.message });
        });
    }

};//...