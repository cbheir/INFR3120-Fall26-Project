const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    //store the users email
    email: {
        type: String,//Email must be text
        required: true,//Email is required
        unique: true,//Email Cannot be duplicate/has to be unique
        lowercase: true,//Used to convert email to lowercase
        trim: true
    },
    //Used to store users password
    password: {
        type: String,//Stores passowrd
        required: true//Password is required and has to be given
    }
});
// Create and export the User model so other files
// can create, retrieve and manage user accounts.
module.exports = mongoose.model('User', userSchema);