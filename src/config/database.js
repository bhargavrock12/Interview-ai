const mongoose = require("mongoose");

// Connect to the MongoDB database using the connection string from the environment variables
// The connection string is stored in the MONGO_URI variable in the .env file
// The connectToDB function is an asynchronous function that attempts to connect to the database
// async means that the function will return a promise, and we can use await to wait for the connection to complete
// promise means that the function will either resolve (succeed) or reject (fail) at some point in the future
async function connectToDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB Database");
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
    }
}

// Export the connectToDB function so it can be used in other parts of the application
module.exports = connectToDB;
