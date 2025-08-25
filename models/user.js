const mongoose = require('mongoose');

const userSchema = {
    email : {
        type : String,
        required : true,

    },
    password : {
        type : String,
        required : true,
        minLength : 6
    }
}

module.exports = mongoose.model('User', userSchema);