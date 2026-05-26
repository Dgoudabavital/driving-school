import { useState } from 'react';

const ContactPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [responseMessage, setResponseMessage] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('loading');

        try {
            const response = await fetch('http://localhost:3001/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (response.ok) {
                setStatus('success');
                setResponseMessage(data.message);
                setFormData({ name: '', email: '', message: '' });
            } else {
                setStatus('error');
                setResponseMessage(data.error || 'Something went wrong');
            }
        } catch {
            setStatus('error');
            setResponseMessage('Could not connect to server. Please try again later.');
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    return (
        <div className="py-12">
            {/* Hero Section */}
            <section className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
                    Get in Touch
                </h1>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
                </p>
            </section>

            <div className="grid md:grid-cols-2 gap-12">
                {/* Contact Form */}
                <section className="bg-white rounded-3xl shadow-sm p-8">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">Send a Message</h2>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-gray-700 font-medium mb-2">
                                Your Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-primary"
                                placeholder="John Doe"
                            />
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-gray-700 font-medium mb-2">
                                Email Address
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-primary"
                                placeholder="john@example.com"
                            />
                        </div>

                        <div>
                            <label htmlFor="message" className="block text-gray-700 font-medium mb-2">
                                Message
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                rows={5}
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-primary resize-none"
                                placeholder="How can we help you?"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={status === 'loading'}
                            className="w-full py-4 bg-brand-primary text-gray-800 rounded-full font-semibold hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {status === 'loading' ? 'Sending...' : 'Send Message'}
                        </button>

                        {status === 'success' && (
                            <div className="p-4 bg-green-100 text-green-700 rounded-xl text-center">
                                {responseMessage}
                            </div>
                        )}

                        {status === 'error' && (
                            <div className="p-4 bg-red-100 text-red-700 rounded-xl text-center">
                                {responseMessage}
                            </div>
                        )}
                    </form>
                </section>

                {/* Contact Info */}
                <section className="space-y-8">
                    <div className="bg-brand-secondary/20 rounded-3xl p-8">
                        <h2 className="text-2xl font-bold text-gray-800 mb-6">Contact Information</h2>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="text-2xl">📍</div>
                                <div>
                                    <h3 className="font-semibold text-gray-800">Address</h3>
                                    <p className="text-gray-600">123 Wellness Street<br />San Francisco, CA 94102</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="text-2xl">📞</div>
                                <div>
                                    <h3 className="font-semibold text-gray-800">Phone</h3>
                                    <p className="text-gray-600">(555) 123-4567</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="text-2xl">✉️</div>
                                <div>
                                    <h3 className="font-semibold text-gray-800">Email</h3>
                                    <p className="text-gray-600">hello@serenitypath.com</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="text-2xl">🕐</div>
                                <div>
                                    <h3 className="font-semibold text-gray-800">Hours</h3>
                                    <p className="text-gray-600">Mon - Fri: 9am - 6pm<br />Sat: 10am - 4pm</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Map Placeholder */}
                    <div className="bg-gray-200 rounded-3xl h-64 flex items-center justify-center">
                        <div className="text-center text-gray-500">
                            <div className="text-4xl mb-2">🗺️</div>
                            <p>Map coming soon</p>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default ContactPage;
