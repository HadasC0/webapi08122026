const bcrypt = require('bcrypt');
const pass = "abc123";
const saltRounds = 11;
let hashFromDB="$2b$11$WeyrOdFQ3EntzVDPtIjFb..M2wj4EYX73eupLrZWhI3NnBdgJA9pO";
bcrypt.hash(pass, saltRounds).then((hashPass)=>{
    console.log(hashPass);
   // hashFromDB=hashPass;
}).catch((err)=>{
    console.log(err);
});

bcrypt.compare(pass,hashFromDB).then((status)=>{
    console.log(status);
}).catch((error)=>{
    console.log(error);
});
// let a=5;
// let b=a-a;
// let c;
// try
// {
//     let c="dd"*"ff";
//     console.log(c);

// }
// catch(err){
// console.log(err.message);
// }
// console.log('finnish');