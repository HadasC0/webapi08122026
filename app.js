const express = require('express'); // ספרייה
const auth=require('./api/v1/middlewares/auth');
const app = express(); // יצירת אובייקט האפליקציה
const productRouter = require('./api/v1/routes/product');
const userRouter = require('./api/v1/routes/user');
const orderRouter = require('./api/v1/routes/order');
const categoryRouter = require('./api/v1/routes/category');

const mongoose = require('mongoose'); // קישור לספריית עבודה מול בסיס הנתונים מסוג מונגו

const connStr = `mongodb+srv://${process.env.MONGO_USER}:${process.env.MONGO_PASS}@cluster0.z4sir7k.mongodb.net/ecomm`; // מחרוזת התחברות
mongoose.connect(connStr).then(() => console.log('mongo is up'))
.catch((err) => console.log('mongo error:', err));

//שליפה של כל המוצרים והדפסה שלהם למסך
//productModel.find().then((data)=>(console.log(data)));

console.log(connStr);
// middleware - זו שכבת ביניים, שבדרך כלל מבצעת שירות מסוים
// זו פונקציה המקבלת 3 פרמטרים
// בקשה, תשובה ונקסט
app.use((req, res, next) => {
    let arr = ["127.0.0.1", "::1", "0.0.0.0"];
    for (let i = 0; i < arr.length; i++) {
        if (req.ip == arr[i]) {
            return next();
        }
    }
    return res.status(403).json({ msg: 'Not Authorized' });
});

app.use(auth);
app.use('/product',auth, productRouter);

app.use('/product', productRouter); // שילוב הראוטר של המוצרים באפליקציה ראשית של המערכת
app.use('/user', userRouter);
app.use('/order', orderRouter);
app.use('/category', categoryRouter);

module.exports = app; // ייצוא אפליקציה

//sss