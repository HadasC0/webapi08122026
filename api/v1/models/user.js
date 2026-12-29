const mongoose=require('mongoose');// קישור לספריית מונוגס
mongoose.pluralize(null);
const userSchema=new mongoose.Schema(
    { // הסכימה של המוצר כוללת רשימת שדות וטיפוס נתונים לכל שדה
        _id:mongoose.Schema.Types.ObjectId,
        userid:Number,
        username:String,
        pass:String,
        fullname:String
       
    }
);// יצירת הסכימה/ המבנה / התבנית של המוצרים
module.exports=mongoose.model('user',userSchema);