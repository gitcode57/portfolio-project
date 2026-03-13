const express = require('express');
const router = express.Router();

const Contact = require('../models/Contact');

// ... (previous routes)

// Contact Form Submission
router.post('/contact', async (req, res) => {
    try {
        console.log('Received contact form submission:', req.body);
        const { name, email, message } = req.body;
        const newContact = new Contact({ name, email, message });
        await newContact.save();
        res.status(201).json({ message: 'Message sent successfully!' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
