import express from 'express';

const router = express.Router();

// Store messages in memory (in production, use a database)
let messages = [];

// Submit contact form
router.post('/', (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        // Validate required fields
        if (!name || !email || !subject || !message) {
            return res.status(400).json({ error: 'All fields are required' });
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ error: 'Invalid email format' });
        }

        // Store the message
        const newMessage = {
            id: Date.now(),
            name,
            email,
            subject,
            message,
            createdAt: new Date().toISOString(),
        };

        messages.push(newMessage);

        console.log('📧 New contact message received:', newMessage);

        res.status(201).json({
            success: true,
            message: 'Message sent successfully!'
        });
    } catch (error) {
        console.error('Error processing contact form:', error);
        res.status(500).json({ error: 'Failed to send message' });
    }
});

// Get all messages (for admin purposes)
router.get('/', (req, res) => {
    res.json(messages);
});

export default router;
