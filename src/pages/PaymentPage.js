import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { FiLock, FiCreditCard, FiCheck, FiArrowLeft, FiX } from 'react-icons/fi';
import { SiVisa, SiMastercard } from 'react-icons/si';
import './PaymentPage.css';

const PaymentPage = () => {
    const navigate = useNavigate();
    const { cartItems, getCartTotal, clearCart } = useCart();
    const [processing, setProcessing] = useState(false);
    const [paymentSuccess, setPaymentSuccess] = useState(false);
    const [paymentError, setPaymentError] = useState(false);

    const [formData, setFormData] = useState({
        cardNumber: '',
        cardHolder: '',
        expiryDate: '',
        cvv: ''
    });

    const [errors, setErrors] = useState({});

    const formatCardNumber = (value) => {
        const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
        const matches = v.match(/\d{4,16}/g);
        const match = (matches && matches[0]) || '';
        const parts = [];

        for (let i = 0, len = match.length; i < len; i += 4) {
            parts.push(match.substring(i, i + 4));
        }

        if (parts.length) {
            return parts.join(' ');
        } else {
            return value;
        }
    };

    const formatExpiryDate = (value) => {
        const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
        if (v.length >= 2) {
            return v.slice(0, 2) + '/' + v.slice(2, 4);
        }
        return v;
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        let formattedValue = value;

        if (name === 'cardNumber') {
            formattedValue = formatCardNumber(value);
        } else if (name === 'expiryDate') {
            formattedValue = formatExpiryDate(value);
        } else if (name === 'cvv') {
            formattedValue = value.replace(/[^0-9]/gi, '').slice(0, 4);
        }

        setFormData(prev => ({
            ...prev,
            [name]: formattedValue
        }));

        // Clear error for this field
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.cardNumber || formData.cardNumber.replace(/\s/g, '').length < 13) {
            newErrors.cardNumber = 'Please enter a valid card number';
        }

        if (!formData.cardHolder || formData.cardHolder.length < 3) {
            newErrors.cardHolder = 'Please enter cardholder name';
        }

        if (!formData.expiryDate || formData.expiryDate.length < 5) {
            newErrors.expiryDate = 'Please enter expiry date';
        }

        if (!formData.cvv || formData.cvv.length < 3) {
            newErrors.cvv = 'Please enter CVV';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const detectCardType = () => {
        const number = formData.cardNumber.replace(/\s/g, '');
        if (number.startsWith('4')) return 'visa';
        if (number.startsWith('5')) return 'mastercard';
        if (number.startsWith('3')) return 'amex';
        return null;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setProcessing(true);

        // Simulate payment processing
        setTimeout(() => {
            setProcessing(false);
            // Randomly succeed or fail for demo
            const success = Math.random() > 0.1; // 90% success rate

            if (success) {
                setPaymentSuccess(true);
                setTimeout(() => {
                    clearCart();
                    navigate('/');
                }, 3000);
            } else {
                setPaymentError(true);
                setTimeout(() => {
                    setPaymentError(false);
                }, 3000);
            }
        }, 2500);
    };

    const cardType = detectCardType();
    const total = getCartTotal();
    const tax = total * 0.05; // 5% tax
    const grandTotal = total + tax;

    if (cartItems.length === 0) {
        return (
            <div className="payment-page">
                <div className="empty-payment">
                    <FiX className="empty-icon" />
                    <h2>No items in cart</h2>
                    <p>Please add items to your cart before proceeding to payment</p>
                    <button className="back-to-menu-btn" onClick={() => navigate('/')}>
                        <FiArrowLeft /> Back to Menu
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="payment-page">
            {/* Header */}
            <div className="payment-header">
                <button className="back-btn" onClick={() => navigate('/')}>
                    <FiArrowLeft />
                </button>
                <h1>Secure Payment</h1>
                <div className="security-badge">
                    <FiLock /> SSL
                </div>
            </div>

            <div className="payment-container">
                {/* Order Summary */}
                <div className="order-summary-section">
                    <h2>Order Summary</h2>
                    <div className="order-items">
                        {cartItems.map((item, index) => (
                            <div key={`${item.id}-${index}`} className="summary-item">
                                <div className="summary-item-info">
                                    <span className="summary-item-name">{item.name}</span>
                                    <span className="summary-item-qty">x{item.quantity}</span>
                                </div>
                                <span className="summary-item-price">${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                    </div>

                    <div className="summary-totals">
                        <div className="summary-row">
                            <span>Subtotal</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                        <div className="summary-row">
                            <span>Tax (5%)</span>
                            <span>${tax.toFixed(2)}</span>
                        </div>
                        <div className="summary-row total-row">
                            <span>Total</span>
                            <span className="total-amount">${grandTotal.toFixed(2)}</span>
                        </div>
                    </div>
                </div>

                {/* Payment Form */}
                <div className="payment-form-section">
                    <div className="payment-method-header">
                        <FiCreditCard className="payment-icon" />
                        <h2>Card Payment</h2>
                    </div>

                    <form onSubmit={handleSubmit} className="payment-form">
                        {/* Card Number */}
                        <div className="form-group">
                            <label htmlFor="cardNumber">Card Number</label>
                            <div className="input-with-icon">
                                <input
                                    type="text"
                                    id="cardNumber"
                                    name="cardNumber"
                                    value={formData.cardNumber}
                                    onChange={handleInputChange}
                                    placeholder="1234 5678 9012 3456"
                                    maxLength="19"
                                    className={errors.cardNumber ? 'error' : ''}
                                />
                                <div className="card-icons">
                                    {cardType === 'visa' && <SiVisa className="card-type-icon visa" />}
                                    {cardType === 'mastercard' && <SiMastercard className="card-type-icon mastercard" />}
                                    {!cardType && (
                                        <>
                                            <SiVisa className="card-type-icon inactive" />
                                            <SiMastercard className="card-type-icon inactive" />
                                        </>
                                    )}
                                </div>
                            </div>
                            {errors.cardNumber && <span className="error-message">{errors.cardNumber}</span>}
                        </div>

                        {/* Cardholder Name */}
                        <div className="form-group">
                            <label htmlFor="cardHolder">Cardholder Name</label>
                            <input
                                type="text"
                                id="cardHolder"
                                name="cardHolder"
                                value={formData.cardHolder}
                                onChange={handleInputChange}
                                placeholder="JOHN DOE"
                                className={errors.cardHolder ? 'error' : ''}
                            />
                            {errors.cardHolder && <span className="error-message">{errors.cardHolder}</span>}
                        </div>

                        {/* Expiry and CVV */}
                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="expiryDate">Expiry Date</label>
                                <input
                                    type="text"
                                    id="expiryDate"
                                    name="expiryDate"
                                    value={formData.expiryDate}
                                    onChange={handleInputChange}
                                    placeholder="MM/YY"
                                    maxLength="5"
                                    className={errors.expiryDate ? 'error' : ''}
                                />
                                {errors.expiryDate && <span className="error-message">{errors.expiryDate}</span>}
                            </div>

                            <div className="form-group">
                                <label htmlFor="cvv">CVV</label>
                                <input
                                    type="text"
                                    id="cvv"
                                    name="cvv"
                                    value={formData.cvv}
                                    onChange={handleInputChange}
                                    placeholder="123"
                                    maxLength="4"
                                    className={errors.cvv ? 'error' : ''}
                                />
                                {errors.cvv && <span className="error-message">{errors.cvv}</span>}
                            </div>
                        </div>

                        {/* Security Badges */}
                        <div className="security-badges">
                            <div className="badge">
                                <FiLock />
                                <span>SSL Encrypted</span>
                            </div>
                            <div className="badge">
                                <FiCheck />
                                <span>PCI DSS Compliant</span>
                            </div>
                        </div>

                        {/* Pay Button */}
                        <button
                            type="submit"
                            className="pay-btn"
                            disabled={processing}
                        >
                            {processing ? (
                                <>
                                    <div className="spinner"></div>
                                    Processing...
                                </>
                            ) : (
                                <>
                                    <FiLock />
                                    Pay ${grandTotal.toFixed(2)}
                                </>
                            )}
                        </button>
                    </form>
                </div>
            </div>

            {/* Success Modal */}
            {paymentSuccess && (
                <div className="modal-overlay">
                    <div className="success-modal">
                        <div className="success-icon-wrapper">
                            <FiCheck className="success-icon" />
                        </div>
                        <h2>Payment Successful!</h2>
                        <p>Your order has been placed successfully</p>
                        <p className="order-number">Order #MT{Math.floor(Math.random() * 10000)}</p>
                    </div>
                </div>
            )}

            {/* Error Modal */}
            {paymentError && (
                <div className="modal-overlay">
                    <div className="error-modal">
                        <div className="error-icon-wrapper">
                            <FiX className="error-icon" />
                        </div>
                        <h2>Payment Failed</h2>
                        <p>There was an issue processing your payment. Please try again.</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PaymentPage;
