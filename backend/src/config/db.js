const mongoose = require("mongoose");

module.exports.connectDB = async () => {
    try {
        const uri = process.env.MONGO_URI;
        if (!uri) {
            throw new Error('MONGO_URI is not set. Make sure .env is loaded and contains MONGO_URI');
        }
        await mongoose.connect(uri).then(() => {
            console.log("Server is connected to DB")
        })
    } catch (err) {
        console.log("Error occured while connecting to DB", err);
    }
}