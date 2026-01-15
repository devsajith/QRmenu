import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);
    const [orderNote, setOrderNote] = useState('');

    // Load cart from localStorage on mount
    useEffect(() => {
        const savedCart = localStorage.getItem('restaurantCart');
        if (savedCart) {
            setCartItems(JSON.parse(savedCart));
        }
    }, []);

    // Save cart to localStorage whenever it changes
    useEffect(() => {
        localStorage.setItem('restaurantCart', JSON.stringify(cartItems));
    }, [cartItems]);

    const addToCart = (item, quantity = 1, customization = '') => {
        setCartItems(prevItems => {
            const existingItemIndex = prevItems.findIndex(
                cartItem => cartItem.id === item.id && cartItem.customization === customization
            );

            if (existingItemIndex > -1) {
                // Item exists, update quantity
                const updatedItems = [...prevItems];
                updatedItems[existingItemIndex].quantity += quantity;
                return updatedItems;
            } else {
                // New item, add to cart
                return [...prevItems, { ...item, quantity, customization }];
            }
        });
    };

    const removeFromCart = (itemId, customization = '') => {
        setCartItems(prevItems =>
            prevItems.filter(item => !(item.id === itemId && item.customization === customization))
        );
    };

    const updateQuantity = (itemId, customization, newQuantity) => {
        if (newQuantity <= 0) {
            removeFromCart(itemId, customization);
            return;
        }

        setCartItems(prevItems =>
            prevItems.map(item =>
                item.id === itemId && item.customization === customization
                    ? { ...item, quantity: newQuantity }
                    : item
            )
        );
    };

    const clearCart = () => {
        setCartItems([]);
        setOrderNote('');
        localStorage.removeItem('restaurantCart');
    };

    const getCartTotal = () => {
        return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
    };

    const getCartItemCount = () => {
        return cartItems.reduce((count, item) => count + item.quantity, 0);
    };

    const value = {
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartTotal,
        getCartItemCount,
        orderNote,
        setOrderNote
    };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
