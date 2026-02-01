const mongoose = require('mongoose');
function connectDB() {
    mongoose.connect(procesqs.env.MONGO_URI)
        .then(() => console.log("Connected to MongoDB"))

}

module.exports = connectDB;     