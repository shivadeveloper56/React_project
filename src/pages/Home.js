import React from "react";
import { useNavigate } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-wrapper">

      {/* Carousel Section */}
      <div className="carousel-wrapper">
        <Slider autoplay autoplaySpeed={3000} infinite arrows={false} dots>
          <div>
            <img src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8" alt="Laptop" />
          </div>
          <div>
            <img src="https://i.pinimg.com/originals/a1/7c/45/a17c45447573632e26950fb865f400c8.jpg" alt="Phone" />
          </div>
          <div>
            <img src="https://img.freepik.com/psd-premium/promocao-de-venda-de-produto-de-marca-de-fone-de-ouvido-vermelho-e-preto-oferece-design-de-modelo-de-banner-de-capa-de-facebook_797457-19.jpg" alt="Headphones" />
          </div>
        </Slider>
      </div>

      {/* Hero Section */}
      <div className="hero-section">
        <h1>Built for Gadget Lovers</h1>
        <p>Explore the latest smartphones, laptops, and accessories — all in one place.</p>
        <button onClick={() => navigate("/products")}>Shop Now</button>
      </div>

      {/* Highlight Grid */}
      <div className="highlight-grid">
        <div className="highlight-card">
          <h3>🚚 Fast Delivery</h3>
          <p>Get your gadgets delivered quickly.</p>
        </div>
        <div className="highlight-card">
          <h3>🔒 Secure Payment</h3>
          <p>Safe and trusted payment methods.</p>
        </div>
        <div className="highlight-card">
          <h3>🔥 Best Deals</h3>
          <p>Grab discounts on top gadgets.</p>
        </div>
        <div className="highlight-card">
          <h3>📱 Latest Tech</h3>
          <p>Stay updated with trending products.</p>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-links">
          <a href="#">Terms & Conditions</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Support</a>
          <a href="#">Contact Us</a>
        </div>
        <p>© 2025 GadgetStore Inc. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Home;
