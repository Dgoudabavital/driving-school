import { useEffect, useState } from 'react';

interface Resource {
    id: number;
    title: string;
    category: string;
    type: string;
    downloadUrl: string;
}

const ResourcesPage = () => {
    const [resources, setResources] = useState<Resource[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeCategory, setActiveCategory] = useState('All');

    const categories = ['All', 'Meditation', 'Mental Health', 'Nutrition', 'Lifestyle'];

    useEffect(() => {
        fetch('http://localhost:3001/api/resources')
            .then(res => res.json())
            .then(data => {
                setResources(data);
                setLoading(false);
            })
            .catch(() => {
                // Fallback data
                setResources([
                    { id: 1, title: 'Beginners Guide to Meditation', category: 'Meditation', type: 'PDF Guide', downloadUrl: '#' },
                    { id: 2, title: 'Stress Management Workbook', category: 'Mental Health', type: 'Workbook', downloadUrl: '#' },
                    { id: 3, title: 'Healthy Eating Habits', category: 'Nutrition', type: 'Video Course', downloadUrl: '#' },
                    { id: 4, title: 'Morning Routine Checklist', category: 'Lifestyle', type: 'Checklist', downloadUrl: '#' },
                    { id: 5, title: 'Sleep Better Tonight', category: 'Lifestyle', type: 'Audio Guide', downloadUrl: '#' },
                    { id: 6, title: 'Mindful Breathing Exercises', category: 'Meditation', type: 'PDF Guide', downloadUrl: '#' },
                ]);
                setLoading(false);
            });
    }, []);

    const filteredResources = activeCategory === 'All'
        ? resources
        : resources.filter(r => r.category === activeCategory);

    const getTypeIcon = (type: string) => {
        switch (type) {
            case 'PDF Guide': return '📄';
            case 'Workbook': return '📓';
            case 'Video Course': return '🎬';
            case 'Checklist': return '✅';
            case 'Audio Guide': return '🎧';
            default: return '📁';
        }
    };

    return (
        <div className="py-12">
            {/* Hero Section */}
            <section className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
                    Wellness Resources
                </h1>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    Free guides, workbooks, and tools to support your wellness journey.
                </p>
            </section>

            {/* Category Filter */}
            <section className="flex flex-wrap justify-center gap-3 mb-12">
                {categories.map((category) => (
                    <button
                        key={category}
                        onClick={() => setActiveCategory(category)}
                        className={`px-6 py-2 rounded-full font-medium transition-all ${activeCategory === category
                                ? 'bg-brand-primary text-gray-800'
                                : 'bg-white text-gray-600 hover:bg-gray-100'
                            }`}
                    >
                        {category}
                    </button>
                ))}
            </section>

            {/* Resources Grid */}
            {loading ? (
                <div className="text-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-primary mx-auto"></div>
                </div>
            ) : (
                <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
                    {filteredResources.map((resource) => (
                        <div
                            key={resource.id}
                            className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-lg transition-shadow"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <span className="text-4xl">{getTypeIcon(resource.type)}</span>
                                <span className="px-3 py-1 bg-brand-secondary/30 text-sm rounded-full">
                                    {resource.category}
                                </span>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">{resource.title}</h3>
                            <p className="text-gray-500 text-sm mb-4">{resource.type}</p>
                            <button
                                className="w-full py-3 bg-brand-primary text-gray-800 rounded-full font-medium hover:bg-opacity-80 transition-all"
                            >
                                Download Free
                            </button>
                        </div>
                    ))}
                </section>
            )}

            {/* Newsletter CTA */}
            <section className="bg-brand-secondary/20 rounded-3xl p-8 md:p-12 text-center">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">Get Weekly Wellness Tips</h2>
                <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                    Subscribe to our newsletter for exclusive resources and wellness insights delivered to your inbox.
                </p>
                <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                    <input
                        type="email"
                        placeholder="Enter your email"
                        className="flex-1 px-6 py-3 rounded-full border border-gray-200 focus:outline-none focus:border-brand-primary"
                    />
                    <button
                        type="submit"
                        className="px-8 py-3 bg-brand-primary text-gray-800 rounded-full font-semibold hover:scale-105 transition-transform"
                    >
                        Subscribe
                    </button>
                </form>
            </section>
        </div>
    );
};

export default ResourcesPage;
