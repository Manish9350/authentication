const express = require('express');
const userRouter = require('./routes/userRoutes')
const app = express();
require('dotenv').config();
const port = process.env.PORT;
const mongoose = require('./models/index')

app.use(express.json());

app.use('/user', userRouter)

app.listen(port, () => {
    console.log(`Server is ${port}`);
    
})