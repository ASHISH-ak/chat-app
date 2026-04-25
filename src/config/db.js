const mongoose = require('mongoose');


const MONGO_URL = process.env.MONGODB_URI;

const connectDB = async() =>{
    try{
        const connect = await mongoose.connect(MONGO_URL);
        console.log('mongodb is connected');
    }
    catch(error){
        console.error(error);
    }
}

module.exports = connectDB;