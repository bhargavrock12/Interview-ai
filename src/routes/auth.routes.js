// Another way of writing

// const { Router } = require('express');

// const authRouter = Router();


const express = require('express');

const authController = require("../controllers/auth.controller");

const authRouter = express.Router();

/**  @route POST /api/auth/register
 * @description Register a new user
 * @access Public
 */

authRouter.post('/register', authController.registerUserController);


module.exports = authRouter;