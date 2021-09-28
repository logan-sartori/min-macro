const mongoose = require('mongoose');
require('dotenv').config();

const connectToDatabase = async () => {
    const url = 
    `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@${process.env.DB_NAME}.mongodb.net/myFirstDatabase?retryWrites=true&w=majority`;
    try {
        await mongoose.connect(url);
        console.log("connected to database");
    } catch (error) {
        console.error(`Error while connecting to MongoDB ${error.message}`);
    }
}

module.exports = connectToDatabase;