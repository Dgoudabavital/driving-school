const express = require('express');
const cors = require('cors');
const path = require('path');
const mongoose = require('mongoose');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Connect to MongoDB
const MONGO_URI = 'mongodb+srv://admin123:admin@mydb.l2viygd.mongodb.net/?appName=mydb';
mongoose.connect(MONGO_URI)
    .then(() => console.log('Connected to MongoDB Successfully!'))
    .catch((err) => console.error('MongoDB connection error:', err));

// Schemas & Models
const contactSchema = new mongoose.Schema({
    name: String,
    phone: String,
    message: String,
    createdAt: { type: Date, default: Date.now }
});
const Contact = mongoose.model('Contact', contactSchema);

const enrollSchema = new mongoose.Schema({
    name: String,
    age: Number,
    phone: String,
    email: String,
    course: String,
    timing: String,
    createdAt: { type: Date, default: Date.now }
});
const Enrollment = mongoose.model('Enrollment', enrollSchema);

// API Routes
app.post('/api/contact', async (req, res) => {
    try {
        console.log('Received payload:', req.body);
        const { type } = req.body;

        if (type === 'contact') {
            const { name, phone, message } = req.body;
            const newContact = new Contact({ name, phone, message });
            await newContact.save();
            console.log('Saved contact to DB:', newContact);
        } else if (type === 'join') {
            const { name, age, phone, email, course, timing } = req.body;
            const newEnrollment = new Enrollment({ name, age, phone, email, course, timing });
            await newEnrollment.save();
            console.log('Saved enrollment to DB:', newEnrollment);
        }

        res.json({ success: true, message: 'Message securely saved to database!' });
    } catch (error) {
        console.error('Error saving to database:', error);
        res.status(500).json({ success: false, error: 'Database saving failed' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
