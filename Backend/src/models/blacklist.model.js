// It's best to use redis cache for storing blacklisted tokens. But for now, we will use mongodb to store blacklisted tokens. 
// We will create a new collection called "blacklist" in our database and store the blacklisted tokens in that collection.

const mongoose = require('mongoose');

const blacklistTokenSchema = new mongoose.Schema({
    token: {
        type: String,
        required: [ true, "Token is required to be added in blacklist" ]
    }
}, {
    timestamps: true
})

const tokenBlacklistModel = mongoose.model("blacklistTokens", blacklistTokenSchema);

module.exports = tokenBlacklistModel;