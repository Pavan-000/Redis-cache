const mongoose = require('mongoose');

//connect function
const connectDB = async () => {
    try {
        await mongoose.connect(
            process.env.MONGO_URL, {

        })
        console.log("MongoDB connected...")
    } catch (error) {
        console.log("DB connection error : ", error);
        process.exit(1);
    }
};


// Schema
const feedSchema = new mongoose.Schema({
    title : String,
    content : String
});

// Model
const Feed = mongoose.model('Feed', feedSchema);

module.exports = { Feed, connectDB };