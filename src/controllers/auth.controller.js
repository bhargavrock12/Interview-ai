const userModel = require("../models/user.model");

const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");

const tokenBlacklistModel = require("../models/blacklist.model");

/**
 * @name registerUserController
 * @description register a new user, expects username, email
 *  and Password in the request body
 * @access Public
 */
async function registerUserController(req, res) {

    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        return res.status(400).json({
            message: "Please provide username, email and password"
        })
    }

    const isUserAlreadyExists = await userModel.findOne({
        $or: [{ username }, { email }]
    })

    if (isUserAlreadyExists) {
        return res.status(400).json({
            message: "User already exists"
        })
    }

    const hash = await bcrypt.hash(password, 10)

    const user = await userModel.create({
        username,
        email,
        password: hash
    })

    // const token = user.generateAuthToken() // We're not using this here.

    // We're using jwt secret key, for that we should go to jwtsecrets.com website and generate secret key and put it in .env file. Then we can use it here.
    const token = jwt.sign(
        { id: user._id, username: user.username },
        process.env.JWT_SECRET,
        { expiresIn: "1d"}
    )

    // Now whatever token we generated, we send it in a cookie to the client. So that the client can use it for authentication in future requests.
    res.cookie("token", token)

    res.status(201).json({
        message: "User registered successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    }) // Here 201 refers to the status code for created. It means that the user has been created successfully.

}


/**
 * @name loginUserController
 * @description login a user, expects email and password in the request body
 * @access Public
 */
async function loginUserController(req, res) {
    const { email, password } = req.body;

    const user = await userModel.findOne({email})

    if (!user) {
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }

    const isPasswordValid = await bcrypt.compare(password, user.password)

    if (!isPasswordValid) {
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }

    // Here status 400 means bad request. It means that the user has provided invalid email or password. So we return 400 status code with message "Invalid email or password".

    // Now we generate a token for the user and send it in a cookie to the client. So that the client can use it for authentication in future requests.
    // Copy paste the same from above
    const token = jwt.sign(
        { id: user._id, username: user.username },
        process.env.JWT_SECRET,
        { expiresIn: "1d"}
    )

    // Now whatever token we generated, we send it in a cookie to the client. So that the client can use it for authentication in future requests.
    res.cookie("token", token)

    res.status(200).json({
        message: "User logged in successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    }) // Here 200 refers to the status code for OK. It means that the user has been logged in successfully.
}

/**
 * @name logoutUserController
 * @description clear token from user cookie and add the token to blacklist collection in database
 * @access public
 */
async function logoutUserController(req, res) {
    const token  = req.cookies.token;

    if (!token) {
        return res.status(400).json({
            message: "No token found in cookies"
        })
    }

    // Now we will add the token to blacklist collection in database. So that the user cannot use this token again for authentication.
    if (token) {
        await tokenBlacklistModel.create({ token });
    }

    res.clearCookie("token")

    res.status(200).json({
        message: "User logged out successfully"
    })
}

/**
 * @name getMeController
 * @description get the current logged in user details
 * @access private
 */
async function getMeController(req, res) {
    const user = await userModel.findById(req.user.id)

    res.status(200).json({
        message: "User details fetched successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    })
}

module.exports = {
    registerUserController,
    loginUserController, 
    logoutUserController,
    getMeController
}