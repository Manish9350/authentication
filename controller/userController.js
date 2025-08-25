const userServices = require('../services/userService');
const userHelper = require('../helper/responseHandler');

// User Signup
const signup = async (req, res) => {
    try{
 const user = await userServices.signup(req.body);
return userHelper.handleOk(res,user);
}
catch(error){
    return await userHelper.handleError(res,error);
}
};

// User login

const login = async (req,res) => {
    try{
    const user = await userServices.login(req.body);
    return userHelper.handleOk(res, user)
}
catch(error){
    return userHelper.handleError(res, error)
}
};

module.exports ={
    signup,
    login
}