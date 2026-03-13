const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const portfolioRoutes = require('./routes/portfolioRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/portfolio', portfolioRoutes);

// Database Connection
mongoose.connect(process.env.MONGO_URI)
.then(async () => {
    console.log('MongoDB connected successfully');
    


    // Seed Dummy Contact
    const Contact = require('./models/Contact');
    const dummyContact = await Contact.findOne({ email: 'dummy@example.com' });
    if (!dummyContact) {
        await Contact.create({
            name: "Test User",
            email: "dummy@example.com",
            message: "This is a dummy message to verify MongoDB Atlas storage."
        });
        console.log('Dummy contact message seeded in Atlas!');
    }
})
.catch((err) => console.error('MongoDB connection error:', err));

// Basic route for testing
app.get('/', (req, res) => {
    res.send('MERN Portfolio API is running...');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
