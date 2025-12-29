import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products, categories, getProductsByCategory } from '../data/products';

const Products = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [sortBy, setSortBy] = useState('featured');
    const [displayedProducts, setDisplayedProducts] = useState(products);

    // Get category from URL params
    useEffect(() => {
        const categoryParam = searchParams.get('category');
        if (categoryParam) {
            setSelectedCategory(categoryParam);
        }
    }, [searchParams]);

    // Filter and sort products
    useEffect(() => {
        let filtered = getProductsByCategory(selectedCategory);

        // Sort products
        switch (sortBy) {
            case 'price-low':
                filtered = [...filtered].sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                filtered = [...filtered].sort((a, b) => b.price - a.price);
                break;
            case 'rating':
                filtered = [...filtered].sort((a, b) => b.rating - a.rating);
                break;
            case 'discount':
                filtered = [...filtered].sort((a, b) => b.discount - a.discount);
                break;
            case 'featured':
            default:
                filtered = [...filtered].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
                break;
        }

        setDisplayedProducts(filtered);
    }, [selectedCategory, sortBy]);

    const handleCategoryChange = (categoryId) => {
        setSelectedCategory(categoryId);
        if (categoryId === 'all') {
            searchParams.delete('category');
        } else {
            searchParams.set('category', categoryId);
        }
        setSearchParams(searchParams);
    };

    return (
        <div className="products-page">
            {/* Page Header */}
            <div className="section-header">
                <h1 className="section-title">
                    {selectedCategory === 'all'
                        ? 'All Products'
                        : categories.find((c) => c.id === selectedCategory)?.name || 'Products'}
                </h1>
                <span style={{ color: 'var(--text-secondary)' }}>
                    {displayedProducts.length} products
                </span>
            </div>

            {/* Category Filter */}
            <div className="category-grid" style={{ marginBottom: '2rem' }}>
                {categories.map((category) => (
                    <button
                        key={category.id}
                        className={`category-card ${selectedCategory === category.id ? 'active' : ''}`}
                        onClick={() => handleCategoryChange(category.id)}
                    >
                        <span className="category-icon">{category.icon}</span>
                        <span className="category-name">{category.name}</span>
                    </button>
                ))}
            </div>

            {/* Sort Dropdown */}
            <div
                style={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    marginBottom: '1.5rem',
                    gap: '1rem',
                    flexWrap: 'wrap',
                }}
            >
                <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    style={{
                        padding: '0.75rem 1.25rem',
                        borderRadius: 'var(--radius-lg)',
                        border: '2px solid var(--neutral-200)',
                        background: 'var(--bg-primary)',
                        fontSize: '0.9rem',
                        fontWeight: '500',
                        cursor: 'pointer',
                        outline: 'none',
                        minWidth: '180px',
                    }}
                >
                    <option value="featured">Featured</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Top Rated</option>
                    <option value="discount">Best Deals</option>
                </select>
            </div>

            {/* Products Grid */}
            {displayedProducts.length > 0 ? (
                <div className="products-grid">
                    {displayedProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            ) : (
                <div
                    style={{
                        textAlign: 'center',
                        padding: '4rem 2rem',
                        background: 'var(--bg-primary)',
                        borderRadius: 'var(--radius-2xl)',
                    }}
                >
                    <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🔍</div>
                    <h2 style={{ marginBottom: '0.5rem' }}>No products found</h2>
                    <p style={{ color: 'var(--text-secondary)' }}>
                        Try selecting a different category
                    </p>
                </div>
            )}
        </div>
    );
};

export default Products;
