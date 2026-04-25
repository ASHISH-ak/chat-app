const app = require('./app');
const  dotenv = require('dotenv').config();
const connectDB = require('./src/config/db');

const PORT = process.env.PORT;

app.listen(PORT,()=>{
    connectDB();
    console.log(`server is running on http://localhost:${PORT}`);
})