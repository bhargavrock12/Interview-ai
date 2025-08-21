const jwt = require("jsonwebtoken")
const tokenBlacklistModel = require("../models/blacklist.model")


async function authUser(req, res, next) {

    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({
            message: "Unauthorized, no token found"
        })
    }

    // Now we will check if the token is blacklisted or not. If the token is blacklisted, 
    // then we will return 401 status code with message "Unauthorized, token is blacklisted". 
    // If the token is not blacklisted, then we will verify the token and get the user details 
    // from the token and attach it to the req object. So that we can use it in the next middleware or controller.
    const isTokenBlacklisted = await tokenBlacklistModel.findOne({ token })

    if (isTokenBlacklisted) {
        return res.status(401).json({
            message: "Token is invalid"
        })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        
        req.user = decoded;
        
        next();

    } catch (err) {
        return res.status(401).json({
            message: "Unauthorized, token is invalid"
        })
    }
}

module.exports = { authUser }