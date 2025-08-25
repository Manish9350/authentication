const handleOk = (res, data) => {
    return res.status(201).json({
        result : true,
        message : 'success',
        payload : data
    })
};

const handleError = (res, error) => {
    return res.status(500).json({
        result : false,
        message : error.message
    })
}

module.exports = {
    handleOk,
    handleError
}