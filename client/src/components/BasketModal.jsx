import React, { useState } from 'react';
import './Basket.css';
import axios from 'axios';
import { FaTrash } from 'react-icons/fa';

const BasketModal = ({ basketItems, onClose, onClearBasket, onRemoveItem }) => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [orderStatus, setOrderStatus] = useState(null);

    const totalAmount = basketItems.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);

    const handlePlaceOrder = () => {
        if (basketItems.length === 0) return;
        setIsSubmitting(true);

        const orderData = {
            customerName: "Guest User",
            items: basketItems,
            totalAmount: totalAmount
        };

        axios.post('http://localhost:5000/orders', orderData)
            .then(() => {
                setOrderStatus('success');
                setIsSubmitting(false);
                setTimeout(() => {
                    onClearBasket();
                    onClose();
                }, 3000);
            })
            .catch(error => {
                console.error("Order failed:", error);
                setOrderStatus('error');
                setIsSubmitting(false);
            });
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <div className="modal-header">
                    <h2>Your Basket:</h2>
                    <button className="close-btn" onClick={onClose}>&times;</button>
                </div>

                {orderStatus === 'success' ? (
                    <div className="success-message">
                        <h3>Order Placed Successfully!</h3>
                        <p>Your food is on the way!</p>
                    </div>
                ) : (
                    <>
                        <div className="basket-items">
                            {basketItems.length === 0 ? (
                                <p className="empty-msg">Your basket is empty. Go add some food! 🍔</p>
                            ) : (
                                basketItems.map((item, index) => (
                                    <div key={index} className="basket-item">
                                        <div className="item-info">
                                            <span className="item-name">{item.name}</span>
                                            <span className="item-price">${item.price}</span>
                                        </div>

                                        <div className="item-center">
                                            <span className="item-qty">x{item.quantity}</span>
                                        </div>

                                        <div className="item-right">
                                            <span className="item-total">${(item.price * item.quantity).toFixed(2)}</span>

                                            <button
                                                className="delete-item-btn"
                                                onClick={() => onRemoveItem(item.id)}
                                                title="Remove Item"
                                            >
                                                <FaTrash />
                                            </button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        <div className="modal-footer">
                            <div className="total-row">
                                <span>Total:</span>
                                <span className="total-price">${totalAmount}</span>
                            </div>
                            <button
                                className="place-order-btn"
                                disabled={basketItems.length === 0 || isSubmitting}
                                onClick={handlePlaceOrder}
                            >
                                {isSubmitting ? 'Processing...' : 'Place Order'}
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default BasketModal;