import { useState } from 'react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
    const [isAdding, setIsAdding] = useState(false);
    const { addToCart, isInCart } = useCart();

    const {
        id,
        name,
        category,
        price,
        originalPrice,
        discount,
        rating,
        reviews,
        image,
    } = product;

    const handleAddToCart = () => {
        setIsAdding(true);
        addToCart(product);

        setTimeout(() => {
            setIsAdding(false);
        }, 1500);
    };

    const renderStars = (rating) => {
        const stars = [];
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;

        for (let i = 0; i < fullStars; i++) {
            stars.push('★');
        }
        if (hasHalfStar) {
            stars.push('☆');
        }
        while (stars.length < 5) {
            stars.push('☆');
        }

        return stars.join('');
    };

    const getCategoryLabel = (cat) => {
        const labels = {
            smartphones: 'Smartphone',
            laptops: 'Laptop',
            tablets: 'Tablet',
            headphones: 'Audio',
            cameras: 'Camera',
            smartwatch: 'Smartwatch',
            gaming: 'Gaming',
        };
        return labels[cat] || cat;
    };

    const inCart = isInCart(id);

    return (
        <div className="product-card">
            <div className="product-image-container">
                {discount > 0 && (
                    <span className="product-badge">-{discount}%</span>
                )}
                <button className="product-wishlist" aria-label="Add to wishlist">
                    ♡
                </button>
                <img
                    src={image}
                    alt={name}
                    className="product-image"
                    onError={(e) => {
                        e.target.src = `https://via.placeholder.com/300x300/f1f5f9/64748b?text=${encodeURIComponent(getCategoryLabel(category))}`;
                    }}
                />
            </div>

            <div className="product-details">
                <span className="product-category">{getCategoryLabel(category)}</span>
                <h3 className="product-title">{name}</h3>

                <div className="product-rating">
                    <span className="rating-stars">{renderStars(rating)}</span>
                    <span className="rating-count">
                        {rating} ({reviews.toLocaleString()})
                    </span>
                </div>

                <div className="product-footer">
                    <div className="product-price">
                        <span className="current-price">${price.toFixed(2)}</span>
                        {originalPrice > price && (
                            <span className="original-price">${originalPrice.toFixed(2)}</span>
                        )}
                    </div>

                    <button
                        className={`add-to-cart-btn ${isAdding || inCart ? 'added' : ''}`}
                        onClick={handleAddToCart}
                        disabled={isAdding}
                    >
                        {isAdding ? '✓ Added!' : inCart ? '+ Add More' : '+ Add'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
