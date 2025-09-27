import React, { useState } from 'react';
import './App.css';
import ProductList from './ProductList';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'products':
        return <ProductList onHomeClick={() => setCurrentPage('home')} />;
      case 'home':
      default:
        return (
          <div className="App">
            <div className="header">
              <div className="navbar">
                <div className="tag">
                  <div className="luxury">
                    <img src="https://cdn.pixabay.com/photo/2020/08/05/13/12/eco-5465432_1280.png" alt="" />
                    <a href="/">
                      <div>
                        <h3>Paradise Nursery</h3>
                        <i>Where Green Meets Serenity</i>
                      </div>
                    </a>
                  </div>
                </div>
                <div className="nav-links">
                  <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('products'); }}>Plants</a>
                </div>
              </div>
            </div>

            <div className="main-content">
              <div className="hero-section">  <div className="hero-content">    <h1>Welcome to Paradise Nursery</h1>    <p>Discover the perfect plants to bring life and beauty to your space</p>    <button className="hero-cta" onClick={() => setCurrentPage('products')}>Get Started</button>  </div></div></div></div>
          </div>
        );
    }
  };

  return renderPage();
}

export default App;
