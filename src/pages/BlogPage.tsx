import { useState } from 'react';
import { Link } from 'react-router-dom';

const BlogPage = () => {
    const [activeCategory, setActiveCategory] = useState('All');

    const categories = ['All', 'Meditation', 'Yoga', 'Nutrition', 'Mental Health', 'Lifestyle'];

    const blogPosts = [
        {
            id: 1,
            title: '5 Morning Rituals for a Peaceful Day',
            excerpt: 'Start your day with intention using these simple mindfulness practices that set a positive tone.',
            image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&h=400&fit=crop',
            category: 'Lifestyle',
            date: 'Dec 10, 2024',
            readTime: '5 min read'
        },
        {
            id: 2,
            title: 'The Science Behind Meditation',
            excerpt: 'Discover how regular meditation practice changes your brain and improves mental clarity.',
            image: 'https://images.unsplash.com/photo-1545389336-cf090694435e?w=600&h=400&fit=crop',
            category: 'Meditation',
            date: 'Dec 8, 2024',
            readTime: '7 min read'
        },
        {
            id: 3,
            title: 'Yoga Poses for Stress Relief',
            excerpt: 'These gentle yoga sequences can help you release tension and find calm after a long day.',
            image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=400&fit=crop',
            category: 'Yoga',
            date: 'Dec 5, 2024',
            readTime: '6 min read'
        },
        {
            id: 4,
            title: 'Mindful Eating: A Complete Guide',
            excerpt: 'Learn how to transform your relationship with food through awareness and intention.',
            image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&h=400&fit=crop',
            category: 'Nutrition',
            date: 'Dec 3, 2024',
            readTime: '8 min read'
        },
        {
            id: 5,
            title: 'Managing Anxiety Naturally',
            excerpt: 'Holistic approaches to reduce anxiety without medication, from breathwork to herbal remedies.',
            image: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=600&h=400&fit=crop',
            category: 'Mental Health',
            date: 'Dec 1, 2024',
            readTime: '10 min read'
        },
        {
            id: 6,
            title: 'Building a Home Yoga Practice',
            excerpt: 'Everything you need to start and maintain a consistent yoga practice at home.',
            image: 'https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?w=600&h=400&fit=crop',
            category: 'Yoga',
            date: 'Nov 28, 2024',
            readTime: '6 min read'
        }
    ];

    const filteredPosts = activeCategory === 'All'
        ? blogPosts
        : blogPosts.filter(post => post.category === activeCategory);

    return (
        <div className="py-12">
            {/* Hero Section */}
            <section className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
                    Wellness Blog
                </h1>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    Insights, tips, and stories to inspire your journey to well-being.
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

            {/* Featured Post */}
            {filteredPosts.length > 0 && (
                <section className="mb-12">
                    <div className="bg-white rounded-3xl shadow-sm overflow-hidden md:flex">
                        <img
                            src={filteredPosts[0].image}
                            alt={filteredPosts[0].title}
                            className="md:w-1/2 h-64 md:h-auto object-cover"
                        />
                        <div className="p-8 md:w-1/2 flex flex-col justify-center">
                            <span className="px-3 py-1 bg-brand-secondary/30 text-sm rounded-full w-fit mb-4">
                                {filteredPosts[0].category}
                            </span>
                            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
                                {filteredPosts[0].title}
                            </h2>
                            <p className="text-gray-600 mb-4">{filteredPosts[0].excerpt}</p>
                            <div className="flex items-center text-gray-500 text-sm mb-6">
                                <span>{filteredPosts[0].date}</span>
                                <span className="mx-2">•</span>
                                <span>{filteredPosts[0].readTime}</span>
                            </div>
                            <Link
                                to="#"
                                className="px-6 py-3 bg-brand-primary text-gray-800 rounded-full font-semibold w-fit hover:scale-105 transition-transform"
                            >
                                Read Article
                            </Link>
                        </div>
                    </div>
                </section>
            )}

            {/* Blog Grid */}
            <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.slice(1).map((post) => (
                    <article
                        key={post.id}
                        className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-lg transition-shadow"
                    >
                        <img
                            src={post.image}
                            alt={post.title}
                            className="w-full h-48 object-cover"
                        />
                        <div className="p-6">
                            <span className="px-3 py-1 bg-brand-secondary/30 text-xs rounded-full">
                                {post.category}
                            </span>
                            <h3 className="text-xl font-semibold text-gray-800 mt-3 mb-2">
                                {post.title}
                            </h3>
                            <p className="text-gray-600 text-sm mb-4">{post.excerpt}</p>
                            <div className="flex items-center justify-between text-gray-500 text-sm">
                                <span>{post.date}</span>
                                <span>{post.readTime}</span>
                            </div>
                        </div>
                    </article>
                ))}
            </section>
        </div>
    );
};

export default BlogPage;
