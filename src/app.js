
const express = require("express");
const cookieParser = require("cookie-parser");

// Create an instance of an Express application
const app = express();

// Configure the app to parse incoming JSON requests
app.use(express.json());
app.use(cookieParser());

// Require all the routes here
const authRouter = require("./routes/auth.routes");

// Use the authRouter for handling routes starting with '/api/auth'
app.use("/api/auth", authRouter);

// Export the app instance for use in other parts of the application
module.exports = app;

// What it does: This code sets up a basic Express.js application. 
// It imports the Express library, creates an instance of an Express application, 
// and configures it to parse incoming JSON requests. Finally, it exports the app 
// instance so that it can be used in other parts of the application.