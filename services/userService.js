const User = require('../models/user');
const bcrypt = require('bcrypt')


const signup = async ({email, password}) => {
if(!email || !password){
    throw new Error('Please fill the both tabs!')
};

const existingUser = await User.findOne({email : email})
if(existingUser){
    throw new Error('Already exist!')
};
const hashedPassword = await bcrypt.hash(password, 10)
const newUser = await User.insertOne({email: email, password : hashedPassword})

return { id : newUser._id }
};

const login = async ({email, password}) => {
const existingUser = await User.findOne({email : email})
if(!existingUser){
throw new Error('User not exist!')
}

const verifyPass = await bcrypt.compare(password, existingUser.password)
if(!verifyPass){
    throw new Error('Invalid Password!')
};
return true;
}

module.exports = {
    signup,
    login
}