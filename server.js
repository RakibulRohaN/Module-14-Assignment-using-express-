const express = require('express');
const cookieParser = require('cookie-parser');

const app = express();
const PORT = 3000;

// Middleware to parse cookies
app.use(cookieParser());

// Route 3: Global Custom Middleware 
app.use((req, res, next) => {
    console.log("Request Received");
    next(); // Pass control to the next handler
});

// Controller function
const getUserProfile = (req, res) => {
    res.json({
        "name": "John Doe",
        "role": "Student"
    });
};

// Route 1: Home Rout
app.get('/', (req, res) => {
    res.json({
        "success": true,
        "message": "Welcome to Express Server"
    });
});

// Route 2: User Route
app.get('/user', getUserProfile);

// Route 4: Cookie Login Route
app.get('/login', (req, res) => {
    res.cookie('user', 'john', { httpOnly: true }); 
    res.send("Cookie has been set successfully!");
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running smoothly on http://localhost:${PORT}`);
});