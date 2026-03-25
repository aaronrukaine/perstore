import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaRegHeart } from "react-icons/fa";
import { BsCart4 } from "react-icons/bs";
import { GoSearch } from "react-icons/go";
import './Navbar.css';

const Navbar = ({ searchTerm = "", setSearchTerm, selectedCategory = "All", setSelectedCategory, cartCount = 0, wishlistCount = 0, products = [] }) => {
  const navigate = useNavigate();
  const [showSuggestions, setShowSuggestions] = useState(false);

  const filteredSuggestions = products
    .filter(p => p.product_name?.toLowerCase().includes(searchTerm.toLowerCase()))
    .slice(0, 5);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark sticky-top shadow navbar-custom">
      <div className="container-fluid px-lg-5">

        {/* LOGO */}
        <Link className="navbar-brand fw-bold fs-3 me-3" to="/">
          <span className="text-warning">PET</span>
          <span className="text-primary">STore</span>
        </Link>

        {/* TOGGLER */}
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-between" id="navbarNav">

          {/* NAV BUTTONS */}
          <div className="d-flex flex-column flex-lg-row gap-2 mb-3 mb-lg-0">
            <Link to="/" className="nav-btn nav-btn-outline">Home</Link>
            <Link to="/products" className="nav-btn nav-btn-outline">Products</Link>
            <Link to="/addproducts" className="nav-btn nav-btn-primary">Upload</Link>
          </div>

          {/* SEARCH */}
          <div className="position-relative w-100 w-lg-50 mx-lg-4 mb-3 mb-lg-0">
            <form className="d-flex" onSubmit={(e) => { e.preventDefault(); navigate('/products'); setShowSuggestions(false); }}>
              <input
                type="text"
                className="form-control rounded-start-pill"
                placeholder="Search products..."
                value={searchTerm}
                onFocus={() => setShowSuggestions(true)}
                onChange={(e) => { setSearchTerm && setSearchTerm(e.target.value); setShowSuggestions(true); }}
              />
              <button className="btn btn-primary rounded-end-pill" type="submit">
                <GoSearch />
              </button>
            </form>

            {showSuggestions && searchTerm && (
              <div className="position-absolute bg-dark text-white w-100 mt-1 rounded shadow" style={{ zIndex: 1000 }}>
                {filteredSuggestions.length > 0 ? (
                  filteredSuggestions.map((item, index) => (
                    <div key={index} className="p-2 border-bottom" style={{ cursor: "pointer" }}
                      onClick={() => { setSearchTerm(item.product_name); setShowSuggestions(false); navigate('/products'); }}>
                      {item.product_name}
                    </div>
                  ))
                ) : (
                  <div className="p-2 text-muted">No results found</div>
                )}
              </div>
            )}
          </div>

          {/* ACTION BUTTONS */}
          <div className="d-flex flex-column flex-lg-row align-items-stretch align-items-lg-center gap-2">

            {/* CATEGORY */}
            <div className="dropdown w-100">
              <button className="btn btn-outline-info btn-sm dropdown-toggle w-100" data-bs-toggle="dropdown">
                {selectedCategory === "All" ? "Categories" : selectedCategory}
              </button>
              <ul className="dropdown-menu dropdown-menu-dark">
                {["All", "Dogs", "Cats", "Rabbits", "Guinea Pigs", "Accessories"].map(cat => (
                  <li key={cat}>
                    <button className="dropdown-item"
                      onClick={() => { setSelectedCategory && setSelectedCategory(cat); setSearchTerm && setSearchTerm(""); navigate('/products'); }}>
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* AUTH */}
            <Link to="/signin" className="nav-btn nav-btn-outline w-100 fw-bold">Sign In</Link>
            <Link to="/signup" className="nav-btn nav-btn-primary w-100 fw-bold text-dark">Sign Up</Link>

            {/* ICON BUTTONS */}
            <div className="d-flex justify-content-center gap-3 mt-2 mt-lg-0">
              <Link to="/wishlist" className="icon-btn position-relative">
                <FaRegHeart />
                <span>{wishlistCount || 0}</span>
              </Link>
              <Link to="/cart" className="icon-btn position-relative">
                <BsCart4 />
                <span>{cartCount || 0}</span>
              </Link>
            </div>

          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;