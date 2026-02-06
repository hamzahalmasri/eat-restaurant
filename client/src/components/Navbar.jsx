import React from 'react';
import { FaShoppingBasket } from 'react-icons/fa';
import './Navbar.css';

const Navbar = ({ basketCount, openBasket }) => {
    return (
        <nav className="navbar">
            <div className="navbar-container">
                <div className="logo">
                    <h1>EAT<span className="dot"> .COM</span></h1>
                </div>

                <button className="basket-btn" onClick={openBasket}>
                    <span className="btn-text">My Order</span>
                    <div className="icon-container">
                        <FaShoppingBasket />
                        <span className="badge">{basketCount}</span>
                    </div>
                </button>
            </div>
        </nav>
    );
};

export default Navbar;