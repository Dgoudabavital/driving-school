const AboutPage = () => {
    const teamMembers = [
        {
            name: 'Dr. Sarah Chen',
            role: 'Founder & Wellness Director',
            image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop',
            bio: 'With 15+ years in holistic wellness, Dr. Chen brings Eastern and Western practices together.'
        },
        {
            name: 'Michael Torres',
            role: 'Lead Yoga Instructor',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop',
            bio: 'Certified yoga therapist specializing in restorative and mindfulness practices.'
        },
        {
            name: 'Emma Williams',
            role: 'Nutrition Specialist',
            image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop',
            bio: 'Registered dietitian focused on sustainable, wholesome eating habits.'
        }
    ];

    return (
        <div className="py-12">
            {/* Hero Section */}
            <section className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
                    About Serenity Path
                </h1>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    We're on a mission to make wellness accessible, personalized, and transformative for everyone.
                </p>
            </section>

            {/* Mission Section */}
            <section className="grid md:grid-cols-3 gap-8 mb-16">
                <div className="bg-white p-8 rounded-2xl shadow-sm text-center">
                    <div className="text-4xl mb-4">🎯</div>
                    <h3 className="text-xl font-semibold mb-3">Our Mission</h3>
                    <p className="text-gray-600">
                        To empower individuals to achieve holistic well-being through personalized guidance and support.
                    </p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-sm text-center">
                    <div className="text-4xl mb-4">👁️</div>
                    <h3 className="text-xl font-semibold mb-3">Our Vision</h3>
                    <p className="text-gray-600">
                        A world where everyone has access to the tools and knowledge for a balanced, healthy life.
                    </p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-sm text-center">
                    <div className="text-4xl mb-4">💚</div>
                    <h3 className="text-xl font-semibold mb-3">Our Values</h3>
                    <p className="text-gray-600">
                        Compassion, authenticity, and continuous growth guide everything we do.
                    </p>
                </div>
            </section>

            {/* Story Section */}
            <section className="bg-brand-secondary/20 rounded-3xl p-8 md:p-12 mb-16">
                <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Our Story</h2>
                <div className="max-w-3xl mx-auto text-gray-600 space-y-4">
                    <p>
                        Serenity Path was founded in 2020 with a simple belief: wellness should be accessible to everyone,
                        not just those who can afford luxury retreats or personal trainers.
                    </p>
                    <p>
                        What started as a small community yoga studio has grown into a comprehensive wellness platform,
                        offering personalized coaching, meditation programs, nutrition guidance, and a supportive community.
                    </p>
                    <p>
                        Today, we've helped over 10,000 individuals find their path to inner peace and physical well-being.
                    </p>
                </div>
            </section>

            {/* Team Section */}
            <section>
                <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Meet Our Team</h2>
                <div className="grid md:grid-cols-3 gap-8">
                    {teamMembers.map((member, index) => (
                        <div key={index} className="bg-white rounded-2xl shadow-sm overflow-hidden">
                            <img
                                src={member.image}
                                alt={member.name}
                                className="w-full h-64 object-cover"
                            />
                            <div className="p-6">
                                <h3 className="text-xl font-semibold text-gray-800">{member.name}</h3>
                                <p className="text-brand-primary font-medium mb-3">{member.role}</p>
                                <p className="text-gray-600">{member.bio}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default AboutPage;
