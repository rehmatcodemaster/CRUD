const mongoose = require('mongoose');

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/mydb') // No options needed
    .then(() => console.log('MongoDB connected successfully'))
    .catch(err => console.error('MongoDB connection error:', err));

// Define the schema
const userSchema = new mongoose.Schema({
    name: String,
    username: String,
    email: String,
});

// Export the model
module.exports = mongoose.model('User', userSchema);