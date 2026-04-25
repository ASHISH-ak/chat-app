const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const userSchema = new mongoose.Schema({
    email:{
        type:String,
        unique:true,
        requried:true
    },
    password:{
        type:String,
        select:false,
        required:true,
        min:[6,"min length is 6"],
        max:[15,"max length is 15"]
    },
    username:{
        type:String,
        required:true,
        min:[3,"min length is 3"],
        max:[15,"max length is 15"]
    }
},
{timestamps:true})

userSchema.methods.comparePassword= async function (password){
    return await bcrypt.compare(password,this.password);
}

userSchema.methods.accessToken = function(){
    const token = jwt.sign({_id:this._id,username:this.username},process.env.JWT_SECRET,{expiresIn:'15m'});
    return token;
}

userSchema.methods.refreshToken = function(){
    const token = jwt.sign({_id:this._id},process.env.JWT_SECRET,{expiresIn:process.env.JWT_EXPIRY_DAY});
    return token    
}

userSchema.statics.hashPassword = async function(password){
    const hashPassword = await bcrypt.hash(password,10);
    return hashPassword;
}

const User = mongoose.model('user',userSchema);

module.exports = User;