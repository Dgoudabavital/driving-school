import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory storage
const contacts = [];
const newsletters = [];

// API Routes

// Contact form submission
app.post('/api/contact', (req, res) => {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    const contact = {
        id: Date.now(),
        name,
        email,
        message,
        createdAt: new Date().toISOString()
    };

    contacts.push(contact);
    console.log('New contact submission:', contact);

    res.json({ success: true, message: 'Thank you for your message! We will get back to you soon.' });
});

// Newsletter subscription
app.post('/api/newsletter', (req, res) => {
    const { email } = req.body;

    if (!email) {
        return res.status(400).json({ error: 'Email is required' });
    }

    if (newsletters.includes(email)) {
        return res.json({ success: true, message: 'You are already subscribed!' });
    }

    newsletters.push(email);
    console.log('New newsletter subscription:', email);

    res.json({ success: true, message: 'Successfully subscribed to our newsletter!' });
});

// Get services
app.get('/api/services', (req, res) => {
    const services = [
        {
            id: 1,
            title: 'Personal Wellness Coaching',
            description: 'One-on-one sessions tailored to your unique wellness journey.',
            icon: '🧘',
            price: '$99/session'
        },
        {
            id: 2,
            title: 'Meditation Programs',
            description: 'Guided meditation courses for stress relief and mental clarity.',
            icon: '🧠',
            price: '$49/month'
        },
        {
            id: 3,
            title: 'Nutrition Counseling',
            description: 'Personalized meal plans and nutritional guidance.',
            icon: '🥗',
            price: '$79/session'
        },
        {
            id: 4,
            title: 'Yoga Classes',
            description: 'Group and private yoga sessions for all skill levels.',
            icon: '🤸',
            price: '$29/class'
        }
    ];
    res.json(services);
});

// Get resources
app.get('/api/resources', (req, res) => {
    const resources = [
        {
            id: 1,
            title: 'Beginners Guide to Meditation',
            category: 'Meditation',
            type: 'PDF Guide',
            downloadUrl: '#'
        },
        {
            id: 2,
            title: 'Stress Management Workbook',
            category: 'Mental Health',
            type: 'Workbook',
            downloadUrl: '#'
        },
        {
            id: 3,
            title: 'Healthy Eating Habits',
            category: 'Nutrition',
            type: 'Video Course',
            downloadUrl: '#'
        },
        {
            id: 4,
            title: 'Morning Routine Checklist',
            category: 'Lifestyle',
            type: 'Checklist',
            downloadUrl: '#'
        }
    ];
    res.json(resources);
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
    console.log(`🚀 Backend server running at http://localhost:${PORT}`);
    console.log(`📡 API endpoints available:`);
    console.log(`   POST /api/contact`);
    console.log(`   POST /api/newsletter`);
    console.log(`   GET  /api/services`);
    console.log(`   GET  /api/resources`);
});
