const mongoose = require('mongoose');
require('dotenv').config();
const URI = process.env.MONGO_URI;

const database = mongoose.connect(URI).then(() => {
    console.log('Database is connected successfully.');
}).catch(() => {
    console.log('Database is not connected.');
    
})

module.exports = database;