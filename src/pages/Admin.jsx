import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useStore } from "../context/StoreContext";

const initialForm = {
  title: "",
  category: "Electronics",
  price: "",
  oldPrice: "",
  rating: "",
  reviews: "",
  image: "",
  badge: "",
  discount: "",
  description: "",
};

export default function Admin() {
  const { currentUser } = useAuth();
  const { products, addProduct, updateProduct, deleteProduct } = useStore();
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState("");
  const [editingId, setEditingId] = useState(null);

  if (currentUser?.role !== "admin") {
    return (
      <section className="page-section">
        <div className="container empty-box">
          <h2>Access denied</h2>
          <p>Only admin can access this page.</p>
        </div>
      </section>
    );
  }

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleEdit = (product) => {
    setEditingId(product.id);
    setForm({
      ...product,
      price: String(product.price),
      oldPrice: String(product.oldPrice),
      rating: String(product.rating),
      reviews: String(product.reviews),
    });
    setMessage("Editing selected product");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title || !form.price || !form.image || !form.description) {
      setMessage("Please fill all required fields");
      return;
    }

    const productData = {
      ...form,
      price: Number(form.price),
      oldPrice: Number(form.oldPrice || 0),
      rating: Number(form.rating || 4),
      reviews: Number(form.reviews || 100),
      stock: true,
    };

    if (editingId) {
      updateProduct({ ...productData, id: editingId });
      setMessage("Product updated successfully");
    } else {
      addProduct(productData);
      setMessage("Product added successfully");
    }

    setEditingId(null);
    setForm(initialForm);
  };

  return (
    <section className="page-section">
      <div className="container admin-layout">
        <div className="admin-form-box">
          <h1 className="section-title">Admin Product Management</h1>
          <p className="section-subtitle">
            Add, edit, and manage all store products from one place.
          </p>

          {message && <div className="compare-banner">{message}</div>}

          <form className="admin-form-grid" onSubmit={handleSubmit}>
            <input
              name="title"
              placeholder="Product Title"
              value={form.title}
              onChange={handleChange}
            />
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
            >
              <option>Electronics</option>
              <option>Fashion</option>
              <option>Sports</option>
              <option>Lifestyle</option>
              <option>Home</option>
            </select>
            <input
              name="price"
              placeholder="Price"
              value={form.price}
              onChange={handleChange}
            />
            <input
              name="oldPrice"
              placeholder="Old Price"
              value={form.oldPrice}
              onChange={handleChange}
            />
            <input
              name="rating"
              placeholder="Rating"
              value={form.rating}
              onChange={handleChange}
            />
            <input
              name="reviews"
              placeholder="Reviews Count"
              value={form.reviews}
              onChange={handleChange}
            />
            <input
              name="image"
              placeholder="Image URL"
              value={form.image}
              onChange={handleChange}
            />
            <input
              name="badge"
              placeholder="Badge Text"
              value={form.badge}
              onChange={handleChange}
            />
            <input
              name="discount"
              placeholder="Discount Text"
              value={form.discount}
              onChange={handleChange}
            />
            <textarea
              name="description"
              rows="5"
              placeholder="Product Description"
              value={form.description}
              onChange={handleChange}
            />

            <button type="submit" className="checkout-btn">
              {editingId ? "Update Product" : "Add Product"}
            </button>
          </form>
        </div>

        <div className="admin-products-box">
          <h3>All Products ({products.length})</h3>

          <div className="admin-products-list">
            {products.map((product) => (
              <div key={product.id} className="admin-product-row">
                <img src={product.image} alt={product.title} />
                <div>
                  <h4>{product.title}</h4>
                  <p>{product.category}</p>
                  <small>${product.price.toFixed(2)}</small>
                </div>
                <div className="admin-actions">
                  <button
                    className="small-btn edit-btn"
                    onClick={() => handleEdit(product)}
                  >
                    Edit
                  </button>
                  <button
                    className="small-btn delete-btn"
                    onClick={() => deleteProduct(product.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
