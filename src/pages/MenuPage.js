import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { menuData, getItemsByCategory } from '../data/menuData';
import { FiShoppingCart, FiPlus, FiMinus, FiTrash2, FiChevronRight } from 'react-icons/fi';
import { BiRestaurant } from 'react-icons/bi';
import './MenuPage.css';

const MenuPage = () => {
    const navigate = useNavigate();
    const { cartItems, addToCart, updateQuantity, removeFromCart, getCartTotal, getCartItemCount } = useCart();
    const [selectedCategory, setSelectedCategory] = useState('appetizers');
    const [showCart, setShowCart] = useState(false);
    const [customizationModal, setCustomizationModal] = useState({ show: false, item: null });
    const [customization, setCustomization] = useState('');

    const filteredItems = getItemsByCategory(selectedCategory);

    const handleAddToCart = (item) => {
        setCustomizationModal({ show: true, item });
    };

    const confirmAddToCart = () => {
        if (customizationModal.item) {
            addToCart(customizationModal.item, 1, customization);
            setCustomizationModal({ show: false, item: null });
            setCustomization('');
        }
    };

    const getItemQuantityInCart = (itemId) => {
        const item = cartItems.find(cartItem => cartItem.id === itemId);
        return item ? item.quantity : 0;
    };

    const handleCheckout = () => {
        if (cartItems.length > 0) {
            navigate('/payment');
        }
    };

    return (
        <div className="menu-page">
            {/* Header */}
            <header className="menu-header">
                <div className="header-content">
                    <div className="restaurant-info">
                        <BiRestaurant className="restaurant-icon" />
                        <div>
                            <h1 className="restaurant-name">Midtown</h1>
                            <p className="restaurant-tagline">Delicious moments await</p>
                        </div>
                    </div>
                    <button className="cart-button" onClick={() => setShowCart(!showCart)}>
                        <FiShoppingCart />
                        {getCartItemCount() > 0 && (
                            <span className="cart-badge">{getCartItemCount()}</span>
                        )}
                    </button>
                </div>
            </header>

            {/* Category Tabs */}
            <div className="category-tabs">
                {menuData.categories.map(category => (
                    <button
                        key={category.id}
                        className={`category-tab ${selectedCategory === category.id ? 'active' : ''}`}
                        onClick={() => setSelectedCategory(category.id)}
                    >
                        <span className="category-icon">{category.icon}</span>
                        <span className="category-name">{category.name}</span>
                    </button>
                ))}
            </div>

            {/* Menu Items Grid */}
            <div className="menu-container">
                <div className="menu-grid">
                    {filteredItems.map(item => {
                        const quantityInCart = getItemQuantityInCart(item.id);
                        return (
                            <div key={item.id} className="menu-item-card">
                                {item.popular && <div className="popular-badge">Popular</div>}
                                <div className="item-image-container">
                                    <div className="item-image-placeholder">
                                        <span className="image-icon">🍽️</span>
                                    </div>
                                </div>
                                <div className="item-details">
                                    <h3 className="item-name">{item.name}</h3>
                                    <p className="item-description">{item.description}</p>
                                    <div className="item-footer">
                                        <span className="item-price">${item.price.toFixed(2)}</span>
                                        {quantityInCart > 0 ? (
                                            <div className="quantity-controls">
                                                <button
                                                    className="qty-btn"
                                                    onClick={() => updateQuantity(item.id, '', quantityInCart - 1)}
                                                >
                                                    <FiMinus />
                                                </button>
                                                <span className="qty-display">{quantityInCart}</span>
                                                <button
                                                    className="qty-btn"
                                                    onClick={() => updateQuantity(item.id, '', quantityInCart + 1)}
                                                >
                                                    <FiPlus />
                                                </button>
                                            </div>
                                        ) : (
                                            <button
                                                className="add-btn"
                                                onClick={() => handleAddToCart(item)}
                                            >
                                                <FiPlus /> Add
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Floating Cart Summary */}
            {cartItems.length > 0 && (
                <div className="floating-cart-summary">
                    <div className="cart-summary-content">
                        <div className="cart-info">
                            <span className="cart-items-count">{getCartItemCount()} items</span>
                            <span className="cart-total">${getCartTotal().toFixed(2)}</span>
                        </div>
                        <button className="checkout-btn" onClick={handleCheckout}>
                            Proceed to Payment <FiChevronRight />
                        </button>
                    </div>
                </div>
            )}

            {/* Cart Sidebar */}
            <div className={`cart-sidebar ${showCart ? 'show' : ''}`}>
                <div className="cart-overlay" onClick={() => setShowCart(false)}></div>
                <div className="cart-content">
                    <div className="cart-header">
                        <h2>Your Order</h2>
                        <button className="close-cart" onClick={() => setShowCart(false)}>×</button>
                    </div>

                    {cartItems.length === 0 ? (
                        <div className="empty-cart">
                            <FiShoppingCart className="empty-icon" />
                            <p>Your cart is empty</p>
                        </div>
                    ) : (
                        <>
                            <div className="cart-items-list">
                                {cartItems.map((item, index) => (
                                    <div key={`${item.id}-${index}`} className="cart-item">
                                        <div className="cart-item-info">
                                            <h4>{item.name}</h4>
                                            {item.customization && (
                                                <p className="customization-note">Note: {item.customization}</p>
                                            )}
                                            <span className="cart-item-price">${item.price.toFixed(2)}</span>
                                        </div>
                                        <div className="cart-item-controls">
                                            <div className="quantity-controls-small">
                                                <button onClick={() => updateQuantity(item.id, item.customization, item.quantity - 1)}>
                                                    <FiMinus />
                                                </button>
                                                <span>{item.quantity}</span>
                                                <button onClick={() => updateQuantity(item.id, item.customization, item.quantity + 1)}>
                                                    <FiPlus />
                                                </button>
                                            </div>
                                            <button
                                                className="remove-item"
                                                onClick={() => removeFromCart(item.id, item.customization)}
                                            >
                                                <FiTrash2 />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="cart-footer">
                                <div className="cart-total-row">
                                    <span>Total</span>
                                    <span className="total-amount">${getCartTotal().toFixed(2)}</span>
                                </div>
                                <button className="checkout-btn-full" onClick={handleCheckout}>
                                    Proceed to Payment
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* Customization Modal */}
            {customizationModal.show && (
                <div className="modal-overlay" onClick={() => setCustomizationModal({ show: false, item: null })}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <h3>Add to Cart</h3>
                        <p className="modal-item-name">{customizationModal.item?.name}</p>
                        <textarea
                            className="customization-input"
                            placeholder="Any special instructions? (optional)"
                            value={customization}
                            onChange={(e) => setCustomization(e.target.value)}
                            rows="3"
                        />
                        <div className="modal-actions">
                            <button
                                className="modal-cancel"
                                onClick={() => {
                                    setCustomizationModal({ show: false, item: null });
                                    setCustomization('');
                                }}
                            >
                                Cancel
                            </button>
                            <button className="modal-confirm" onClick={confirmAddToCart}>
                                Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MenuPage;
