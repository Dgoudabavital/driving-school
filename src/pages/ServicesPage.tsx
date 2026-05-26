import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

interface Service {
    id: number;
    title: string;
    description: string;
    icon: string;
    price: string;
}

const ServicesPage = () => {
    const [services, setServices] = useState<Service[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:3001/api/services')
            .then(res => res.json())
            .then(data => {
                setServices(data);
                setLoading(false);
            })
            .catch(() => {
                // Fallback data if backend is not running
                setServices([
                    { id: 1, title: 'Personal Wellness Coaching', description: 'One-on-one sessions tailored to your unique wellness journey.', icon: '🧘', price: '$99/session' },
                    { id: 2, title: 'Meditation Programs', description: 'Guided meditation courses for stress relief and mental clarity.', icon: '🧠', price: '$49/month' },
                    { id: 3, title: 'Nutrition Counseling', description: 'Personalized meal plans and nutritional guidance.', icon: '🥗', price: '$79/session' },
                    { id: 4, title: 'Yoga Classes', description: 'Group and private yoga sessions for all skill levels.', icon: '🤸', price: '$29/class' },
                ]);
                setLoading(false);
            });
    }, []);

    return (
        <div className="py-12">
            {/* Hero Section */}
            <section className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
                    Our Services
                </h1>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    Discover personalized wellness solutions designed to nurture your mind, body, and spirit.
                </p>
            </section>

            {/* Services Grid */}
            {loading ? (
                <div className="text-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-primary mx-auto"></div>
                </div>
            ) : (
                <section className="grid md:grid-cols-2 gap-8 mb-16">
                    {services.map((service) => (
                        <div
                            key={service.id}
                            className="bg-white rounded-2xl shadow-sm p-8 hover:shadow-lg transition-shadow"
                        >
                            <div className="text-5xl mb-4">{service.icon}</div>
                            <h3 className="text-2xl font-semibold text-gray-800 mb-3">{service.title}</h3>
                            <p className="text-gray-600 mb-4">{service.description}</p>
                            <div className="flex items-center justify-between">
                                <span className="text-2xl font-bold text-brand-primary">{service.price}</span>
                                <Link
                                    to="/contact"
                                    className="px-6 py-2 bg-brand-secondary text-gray-800 rounded-full font-medium hover:bg-opacity-80 transition-all"
                                >
                                    Book Now
                                </Link>
                            </div>
                        </div>
                    ))}
                </section>
            )}

            {/* CTA Section */}
            <section className="bg-brand-primary/30 rounded-3xl p-8 md:p-12 text-center">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">Not sure where to start?</h2>
                <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                    Book a free 15-minute consultation call with our wellness experts to find the perfect program for you.
                </p>
                <Link
                    to="/contact"
                    className="inline-block px-8 py-4 bg-brand-primary text-gray-800 rounded-full font-semibold hover:scale-105 transition-transform"
                >
                    Schedule Free Consultation
                </Link>
            </section>
        </div>
    );
};

export default ServicesPage;
