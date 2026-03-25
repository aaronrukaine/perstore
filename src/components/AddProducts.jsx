import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './AddProducts.css';

const AddProducts = () => {
  // FORM STATES
  const [name, setName] = useState("");
  const [cost, setCost] = useState("");
  const [desc, setDesc] = useState("");
  const [category, setCategory] = useState("Dogs"); 
  const [file, setFile] = useState(null);

  // FEEDBACK STATES
  const [loading, setLoading] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    setError("");
    setSuccess("");
    setLoading("Please wait as we upload your product...");

    const formData = new FormData();
    formData.append("product_name", name);
    formData.append("product_cost", cost);
    formData.append("product_description", `[${category}] ${desc}`);
    formData.append("product_photo", file);

    try {
      await axios.post("http://tarayia.alwaysdata.net/api/addproducts", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      setLoading("");
      setSuccess("Product successfully added to the " + category + " category!");

      setTimeout(() => {
        navigate('/products');
      }, 2000);

    } catch (err) {
      setLoading("");
      setError("Upload failed: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div className="container py-5 mt-5">
      <div className="addproduct-card">
        <h3 className="text-center">Add New Product</h3>

        {/* FEEDBACK MESSAGES */}
        <div className="text-center mb-3">
          {loading && <p className="feedback-msg feedback-warning">{loading}</p>}
          {success && <p className="feedback-msg feedback-success">{success}</p>}
          {error && <p className="feedback-msg feedback-error">{error}</p>}
        </div>

        <form onSubmit={handleSubmit}>
          {/* CATEGORY SELECT */}
          <div className="mb-3">
            <label className="form-label fw-bold small text-muted text-uppercase">Select Category</label>
            <select className="form-select" value={category} onChange={e => setCategory(e.target.value)}>
              <option value="Dogs">Dogs</option>
              <option value="Cats">Cats</option>
              <option value="Rabbits">Rabbits</option>
              <option value="Guinea Pigs">Guinea Pigs</option>
              <option value="Accessories">Accessories</option>
            </select>
          </div>

          <div className="mb-3">
            <input type="text" className="form-control" placeholder="Product Name" 
              onChange={e => setName(e.target.value)} required />
          </div>

          <div className="mb-3">
            <input type="number" className="form-control" placeholder="Cost (Ksh)" 
              onChange={e => setCost(e.target.value)} required />
          </div>

          <div className="mb-3">
            <textarea className="form-control" rows="3" placeholder="Describe your product..." 
              onChange={e => setDesc(e.target.value)} required />
          </div>

          <div className="mb-4">
            <label className="form-label fw-bold small text-muted text-uppercase">Upload Photo</label>
            <input type="file" className="form-control" accept="image/*"
              onChange={e => setFile(e.target.files[0])} required />
          </div>

          <button type="submit" className="btn btn-primary w-100 fw-bold py-2" disabled={loading !== ""}>
            {loading ? "Uploading..." : "Upload Product"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddProducts;