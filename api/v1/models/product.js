const mongoose=require('mongoose');//קישור לספריית מונגוס
mongoose.pluralize(null);
const productSchema = new mongoose.Schema(
  { // הסכימה של המוצר כוללת רשימת שדות וטיפוס נתונים לכל שדה
    _id:mongoose.Schema.Types.ObjectId,
    pid: Number,
    pname: String,
    price: Number,
    pdesc: String,
    cid: Number,
  }
); // יצירת הסכמה של המוצרים
module.exports=mongoose.model('product',productSchema); // יצירת מודל העבודה מול בסיס הנתונים