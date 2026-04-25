const express = require('express');
const app = express();
const authRoutes = require('./src/routes/auth.routes');

app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use('/api/v1/auth',authRoutes);


module.exports = app;