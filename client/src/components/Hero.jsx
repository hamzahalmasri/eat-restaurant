import React from 'react';
import './Hero.css';
import videoBg from '../assets/hero-video.mp4';

const Hero = () => {
    return (
        <div className="hero-container">
            <div className="video-overlay"></div>
            <video autoPlay loop muted playsInline className="hero-video">
                <source src={videoBg} type="video/mp4" />
                Your browser does not support the video tag.
            </video>

            <div className="hero-content">
                <h1>CRAVING SOMETHING <br /><span className="highlight">DELICIOUS?</span></h1>
                <p>Fresh ingredients, tasty meals, and the fastest delivery in town.</p>
                <button className="cta-btn" onClick={() => window.scrollTo(0, 700)}>
                    View Menu
                </button>
            </div>
        </div>
    );
};

export default Hero;