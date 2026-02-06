import React, { useState, useEffect } from 'react';
import './App.css'
import axios from 'axios';
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import MenuCard from './components/MenuCard.jsx'
import BasketModal from './components/BasketModal.jsx';

function App() {

  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [basketItems, setBasketItems] = useState([]);
  const [isBasketOpen, setIsBasketOpen] = useState(false);

  useEffect(() => {
    axios.get('http://localhost:5000/menu')
      .then(response => {
        setMenuItems(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Error fetching menu:", error);
        setLoading(false);
      });
  }, []);


  const addToBasket = (item, quantity) => {
    setBasketItems(prevItems => {
      const existingItem = prevItems.find(i => i.id === item.id);

      if (existingItem) {
        return prevItems.map(i =>
          i.id === item.id ? { ...i, quantity: i.quantity + quantity } : i
        );
      } else {
        return [...prevItems, { ...item, quantity }];
      }
    });
  };

  const removeFromBasket = (itemId) => {
    setBasketItems(prevItems => prevItems.filter(item => item.id !== itemId));
  };

  const totalItemsCount = basketItems.reduce((acc, item) => acc + item.quantity, 0);


  const groupedMenu = menuItems.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});

  return (
    <div className="App">

      <Navbar
        basketCount={totalItemsCount}
        openBasket={() => setIsBasketOpen(true)}
      />

      <Hero />

      <div id="menu-area">
        {loading ? (
          <h2 style={{ textAlign: 'center', padding: '50px' }}>Loading Menu...</h2>
        ) : (
          Object.keys(groupedMenu).map(category => (
            <section key={category} className="menu-section">
              <h2 className="section-title">{category}</h2>
              <div className="cards-grid">
                {groupedMenu[category].map(item => (
                  <MenuCard
                    key={item.id}
                    item={item}
                    onAddToBasket={addToBasket}
                  />
                ))}
              </div>
            </section>
          ))
        )}
      </div>

      {isBasketOpen && (
        <BasketModal
          basketItems={basketItems}
          onClose={() => setIsBasketOpen(false)}
          onClearBasket={() => setBasketItems([])}
          onRemoveItem={removeFromBasket}
        />
      )}
    </div>
  );
}

export default App;