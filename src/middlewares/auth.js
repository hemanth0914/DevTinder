var jwt = require('jsonwebtoken');
const { User } = require('../models/user');


const userAuth = async(req, res, next) => {
    // Read the token from req cookies
    try{
        const token = req.cookies.token

        if(!token){
            throw new Error("Token is not valid")
        }

        const decodedData = jwt.verify(token, "Hemanth@0914")

        // Validate the token 
        const {_id} = decodedData

        const user = await User.findById(_id)

        if(!user){
            throw new Error("User not found")
        }
        req.user = user;
        next()
    }
    catch(err){
        res.status(400).send("Error: " + err.message)
    }


    
}

module.exports = {
    userAuth
}