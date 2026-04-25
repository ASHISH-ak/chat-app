const userModel = require('../models/user.model');

module.exports.login=async(req,res,next)=>{
    const {email,password} = req.body;

    if( !email || !password){
        return res.status(401).json({
            message:"all fields are required"
        })
    }

    const user = await userModel.findOne({email}).select('+password');

    if(!user){
        return res.status(400).json({
            success:false,
            message:"invalid email or password"
        })
    }
 
    const isMatch = await user.comparePassword(password);
   
    if(!isMatch){
        return res.status(400).json({
            success:false,
            message:"invalid email or password"
        })
    }

    const accessToken = await user.accessToken();

    const refreshToken = await user.refreshToken();

    return res.status(200).cookie('refreshToken',refreshToken,{
        httpOnly:true,
        secure:process.env.NODE_ENV === "development"?false:true,
    }).json({
        success:true,
        message:"login successfully",
        data:{
            token:accessToken
        }
    })
}

module.exports.register= async(req,res,next)=>{
    const {username,email,password} = req.body;

    if(!username || !email || !password){
        return res.status(400).json({
            success:false,
            message:"all fields are required"
        })
    }

    const isExists = await userModel.findOne({email});

    if(isExists){
        return res.status(400).json({
            success:false,
            message:"user alredy exists"
        })
    }

    const hashPassword = await userModel.hashPassword(password);

    const user = await userModel.create({
        username,
        email,
        password:hashPassword
    })

    res.status(200).json({
        success:true,
        message:"user registred successfully"
    })


}