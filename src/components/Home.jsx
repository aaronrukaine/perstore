import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../components/Home.css';

const Home = ({ setSelectedCategory }) => {
  const navigate = useNavigate();

  const categories = [
    { name: "Dogs", img: "/img/dog3.avif" },
    { name: "Cats", img: "/img/cat1.avif" },
    { name: "Rabbits", img: "/img/rabbi1.avif" },
    { name: "Guinea Pigs", img: "/img/pig1.avif" }
  ];

  const handleCategoryClick = (catName) => {
    if (setSelectedCategory) {
      setSelectedCategory(catName);
    }
    navigate('/products');
  };

  return (
    <div className="home-page">
      {/* --- HERO CAROUSEL --- */}
      <div id="shofyHero" className="carousel slide hero-carousel" data-bs-ride="carousel">
        <div className="carousel-inner">
          <div className="carousel-item active" data-bs-interval="4000">
            <img src="/img/did.jpg" className="d-block w-100 carousel-img" alt="Dogs" />
            <div className="carousel-caption">
              <h1>Premium Dogs</h1>
              <p>Power your life with the best canine friends.</p>
              <button className="btn btn-primary carousel-btn" onClick={() => handleCategoryClick('Dogs')}>Shop Dogs</button>
            </div>
          </div>
          <div className="carousel-item" data-bs-interval="4000">
            <img src="/img/ctabanner1.jpg.webp" className="d-block w-100 carousel-img" alt="Cats" />
            <div className="carousel-caption">
              <h1>Premium Cats</h1>
              <p>Upgrade your home with elegant feline companions.</p>
              <button className="btn btn-primary carousel-btn" onClick={() => handleCategoryClick('Cats')}>Shop Cats</button>
            </div>
          </div>
        </div>

        {/* Arrows */}
        <button className="carousel-control-prev" type="button" data-bs-target="#shofyHero" data-bs-slide="prev">
          <span className="carousel-control-prev-icon"></span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#shofyHero" data-bs-slide="next">
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>

      {/* --- CATEGORIES --- */}
      <div className="container py-5">
        <h2 className="section-title">Browse Categories</h2>
        <div className="row justify-content-center">
          {categories.map((cat, index) => (
            <div className="col-6 col-md-3 mb-4" key={index}>
              <div className="category-card" onClick={() => handleCategoryClick(cat.name)}>
                <div className="category-circle">
                  <img src={cat.img} alt={cat.name} />
                </div>
                <h4>{cat.name}</h4>
                <span className="view-all-link">View All →</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;