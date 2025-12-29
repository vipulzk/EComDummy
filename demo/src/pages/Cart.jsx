import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Cart = () => {
    const {
        items,
        removeFromCart,
        updateQuantity,
        getSubtotal,
        getSavings,
        getCartCount,
        clearCart,
    } = useCart();

    const subtotal = getSubtotal();
    const savings = getSavings();
    const shipping = subtotal > 99 ? 0 : 9.99;
    const tax = subtotal * 0.08; // 8% tax
    const total = subtotal + shipping + tax;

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

    if (items.length === 0) {
        return (
            <div className="cart-page">
                <div className="cart-header">
                    <h1 className="cart-title">Shopping Cart</h1>
                </div>
                <div className="cart-empty">
                    <div className="cart-empty-icon">🛒</div>
                    <h2 className="cart-empty-title">Your cart is empty</h2>
                    <p className="cart-empty-text">
                        Looks like you haven't added anything to your cart yet.
                        <br />
                        Start shopping to add items!
                    </p>
                    <Link to="/products" className="btn-primary">
                        Continue Shopping →
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="cart-page">
            <div className="cart-header">
                <h1 className="cart-title">
                    Shopping Cart <span className="cart-count">({getCartCount()} items)</span>
                </h1>
                <button
                    className="btn-secondary"
                    onClick={clearCart}
                    style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                >
                    Clear Cart
                </button>
            </div>

            <div className="cart-content">
                {/* Cart Items */}
                <div className="cart-items">
                    {items.map((item) => (
                        <div key={item.id} className="cart-item">
                            <div className="cart-item-image">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    onError={(e) => {
                                        e.target.src = `https://via.placeholder.com/100x100/f1f5f9/64748b?text=${encodeURIComponent(getCategoryLabel(item.category))}`;
                                    }}
                                />
                            </div>

                            <div className="cart-item-details">
                                <h3>{item.name}</h3>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                                    {getCategoryLabel(item.category)}
                                </p>
                                <p className="cart-item-price">
                                    ${(item.price * item.quantity).toFixed(2)}
                                </p>
                            </div>

                            <div className="cart-item-actions">
                                <div className="quantity-control">
                                    <button
                                        className="quantity-btn"
                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                        aria-label="Decrease quantity"
                                    >
                                        −
                                    </button>
                                    <span className="quantity-value">{item.quantity}</span>
                                    <button
                                        className="quantity-btn"
                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                        aria-label="Increase quantity"
                                    >
                                        +
                                    </button>
                                </div>

                                <button
                                    className="remove-btn"
                                    onClick={() => removeFromCart(item.id)}
                                >
                                    🗑 Remove
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Cart Summary */}
                <div className="cart-summary">
                    <h2 className="cart-summary-title">Order Summary</h2>

                    <div className="cart-summary-row">
                        <span>Subtotal</span>
                        <span>${subtotal.toFixed(2)}</span>
                    </div>

                    {savings > 0 && (
                        <div className="cart-summary-row discount">
                            <span>You Save</span>
                            <span>-${savings.toFixed(2)}</span>
                        </div>
                    )}

                    <div className="cart-summary-row">
                        <span>Shipping</span>
                        <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                    </div>

                    <div className="cart-summary-row">
                        <span>Estimated Tax</span>
                        <span>${tax.toFixed(2)}</span>
                    </div>

                    <div className="cart-summary-divider"></div>

                    <div className="cart-summary-total">
                        <span>Total</span>
                        <span>${total.toFixed(2)}</span>
                    </div>

                    {subtotal < 99 && (
                        <p
                            style={{
                                fontSize: '0.875rem',
                                color: 'var(--primary-600)',
                                marginBottom: '1rem',
                                textAlign: 'center',
                            }}
                        >
                            Add ${(99 - subtotal).toFixed(2)} more for FREE shipping!
                        </p>
                    )}

                    <button className="checkout-btn">
                        Proceed to Checkout →
                    </button>

                    {/* Promo Code */}
                    <div className="cart-promo">
                        <p
                            style={{
                                fontSize: '0.875rem',
                                fontWeight: '600',
                                marginBottom: '0.75rem',
                            }}
                        >
                            Have a promo code?
                        </p>
                        <div className="promo-input-group">
                            <input
                                type="text"
                                className="promo-input"
                                placeholder="Enter code"
                            />
                            <button className="promo-btn">Apply</button>
                        </div>
                    </div>

                    {/* Trust Badges */}
                    <div
                        style={{
                            marginTop: '1.5rem',
                            paddingTop: '1.5rem',
                            borderTop: '1px solid var(--neutral-200)',
                            display: 'flex',
                            justifyContent: 'center',
                            gap: '1rem',
                            fontSize: '1.5rem',
                        }}
                    >
                        <span title="Secure Payment">🔒</span>
                        <span title="Free Returns">↩️</span>
                        <span title="24/7 Support">🎧</span>
                    </div>
                </div>
            </div>

            {/* Continue Shopping */}
            <div style={{ marginTop: '2rem', textAlign: 'center' }}>
                <Link
                    to="/products"
                    style={{
                        color: 'var(--primary-600)',
                        fontWeight: '600',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                    }}
                >
                    ← Continue Shopping
                </Link>
            </div>
        </div>
    );
};

export default Cart;
