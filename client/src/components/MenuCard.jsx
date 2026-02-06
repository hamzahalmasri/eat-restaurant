import React, { useState } from 'react';
import './Menu.css';

const MenuCard = ({ item, onAddToBasket }) => {
    const [quantity, setQuantity] = useState(1);

    const handleQuantity = (type) => {
        if (type === 'inc') {
            setQuantity(prev => prev + 1);
        } else {
            if (quantity > 1) setQuantity(prev => prev - 1);
        }
    };

    const handleAdd = () => {
        onAddToBasket(item, quantity);
        setQuantity(1);
    };

    return (
        <div className="menu-card">
            <div className="card-image">
                <img src={item.image_url} alt={item.name} />
            </div>
            <div className="card-details">
                <h3>{item.name}</h3>
                <p className="description">{item.description}</p>
                <div className="price-row">
                    <span className="price">${item.price}</span>
                </div>

                {/* التحكم بالكمية وزر الإضافة */}
                <div className="card-actions">
                    <div className="quantity-selector">
                        <button onClick={() => handleQuantity('dec')}>-</button>
                        <span>{quantity}</span>
                        <button onClick={() => handleQuantity('inc')}>+</button>
                    </div>
                    <button className="add-btn" onClick={handleAdd}>
                        Add to Order
                    </button>
                </div>
            </div>
        </div>
    );
};

export default MenuCard;