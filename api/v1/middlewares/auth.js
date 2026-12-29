const jwt=require('jsonwebtoken');//ספרייה
module.exports=(req,res,next) =>{

    try{
        const authString=req.headers.Authorization;
        const token=authString.split(' ')[1];
        const obj=jwt.verify(token,process.env.JWT_SECRET);
        console.log(obj);
        req.uid=obj.Uid;//הוספה של שדה חדש לבקשה עם קוד המשתמש ששלח את הבקשה
        next();

    }
    catch(error)
    {
        return res.status(500).json({msg:error});
    }

};