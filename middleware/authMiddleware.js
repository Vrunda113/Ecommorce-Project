import JWT from 'jsonwebtoken'
import userModel from '../models/userModel.js';

export const signin =async(req,res,next)=>{
    try{

        const token = req.headers.authorization;

        if (!token) {
             return res.status(401).send({ ok: false, message: "No token provided" });
        }

        const decode=JWT.verify(req.headers.authorization,process.env.JWT_SECRET);
        req.user=decode;
        next();
    }catch(error){
            return res.status(401).send({ ok:false, message:"Invalid or expired token" });
            console.log(error)

    }
    
}

export const isAdmin=async (req,res,next)=>{
    try{
        const user=await userModel.findById(req.user._id)
        if(!user.role!==1){
            return res.status(401).send({
                success:false,
                message:"usauthorized"
            })
        }
        else{
            next();
        }
    }catch(error)
    {
        console.log(error)
    }
}