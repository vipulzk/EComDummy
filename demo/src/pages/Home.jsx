import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { categories, getFeaturedProducts } from '../data/products';

const Home = () => {
    const featuredProducts = getFeaturedProducts();

    const features = [
        {
            icon: '🚚',
            title: 'Free Shipping',
            text: 'Free shipping on orders over $99',
        },
        {
            icon: '🔒',
            title: 'Secure Payment',
            text: '100% secure payment processing',
        },
        {
            icon: '↩️',
            title: 'Easy Returns',
            text: '30-day hassle-free returns',
        },
        {
            icon: '🎧',
            title: '24/7 Support',
            text: 'Dedicated customer support team',
        },
    ];

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-content">
                    <span className="hero-badge">🔥 New Year Sale - Up to 40% Off!</span>
                    <h1 className="hero-title">
                        Premium Electronics for the Modern Lifestyle
                    </h1>
                    <p className="hero-subtitle">
                        Discover the latest smartphones, laptops, and gadgets at unbeatable
                        prices. Quality meets innovation at ElectroMart.
                    </p>
                    <Link to="/products" className="hero-cta">
                        Shop Now →
                    </Link>
                </div>
            </section>

            {/* Categories Section */}
            <section className="categories-section">
                <div className="section-header">
                    <h2 className="section-title">Shop by Category</h2>
                    <Link to="/products" className="section-link">
                        View All →
                    </Link>
                </div>
                <div className="category-grid">
                    {categories.slice(1).map((category) => (
                        <Link
                            key={category.id}
                            to={`/products?category=${category.id}`}
                            className="category-card"
                        >
                            <span className="category-icon">{category.icon}</span>
                            <span className="category-name">{category.name}</span>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Featured Products Section */}
            <section className="featured-section">
                <div className="section-header">
                    <h2 className="section-title">Featured Products</h2>
                    <Link to="/products" className="section-link">
                        View All →
                    </Link>
                </div>
                <div className="products-grid">
                    {featuredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <div className="features-grid">
                    {features.map((feature, index) => (
                        <div key={index} className="feature-card">
                            <div className="feature-icon">{feature.icon}</div>
                            <h3 className="feature-title">{feature.title}</h3>
                            <p className="feature-text">{feature.text}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Newsletter Section */}
            <section className="newsletter-section">
                <div className="hero" style={{ background: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)' }}>
                    <div className="hero-content">
                        <h2 className="hero-title" style={{ fontSize: '2rem' }}>
                            Stay Updated with Latest Deals
                        </h2>
                        <p className="hero-subtitle">
                            Subscribe to our newsletter and get exclusive offers, new product
                            announcements, and tech tips delivered to your inbox.
                        </p>
                        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                style={{
                                    padding: '1rem 1.5rem',
                                    borderRadius: '9999px',
                                    border: 'none',
                                    fontSize: '1rem',
                                    minWidth: '280px',
                                    outline: 'none',
                                }}
                            />
                            <button
                                className="hero-cta"
                                style={{ padding: '1rem 2rem' }}
                            >
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
