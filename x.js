require('dotenv').config();
const jwt=require('jsonwebtoken');//קישור לספרייה

const token = jwt.sign({Uid:23,Email:"cohen3319@gmail.com"}, process.env.JWT_SECRET, { expiresIn: '1h' });//טוקן המכיל אוביקט עם קוד משתמש ומייל
console.log(token);
