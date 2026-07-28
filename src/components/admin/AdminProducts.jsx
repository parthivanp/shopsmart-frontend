import { useState } from "react";
import { useStore } from "../../context/StoreContext";

const initialForm = {
  title: "",
  category: "",
  price: "",
  oldPrice: "",
  rating: "",
  reviews: "",
  stock: "",
  image: "",
  badge: "",
  discount: "",
  description: "",
};

export default function AdminProducts() {
  const { products, categories, addProduct, updateProduct, deleteProduct } =
    useStore();

  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleEdit = (product) => {
    setEditingId(product._id);

    setForm({
      title: product.title || "",
      category: product.category || "",
      price: String(product.price || ""),
      oldPrice: String(product.oldPrice || ""),
      rating: String(product.rating || ""),
      reviews: String(product.reviews || ""),
      stock: String(product.stock ?? ""),
      image: product.image || "",
      badge: product.badge || "",
      discount: String(product.discount || ""),
      description: product.description || "",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    setMessage("Editing product...");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !form.title ||
      !form.category ||
      !form.price ||
      !form.stock ||
      !form.image ||
      !form.description
    ) {
      setMessage("Please fill all required fields");
      return;
    }

    const productData = {
      ...form,
      price: Number(form.price),
      oldPrice: Number(form.oldPrice || 0),
      rating: Number(form.rating || 4),
      reviews: Number(form.reviews || 100),
      stock: Number(form.stock || 0),
      discount: Number(form.discount || 0),
      featured: false,
      isActive: true,
    };

    setLoading(true);

    try {
      if (editingId) {
        await updateProduct(editingId, productData);
        setMessage("Product updated successfully");
      } else {
        await addProduct(productData);
        setMessage("Product added successfully");
      }

      setEditingId(null);
      setForm(initialForm);
    } catch (error) {
      setMessage(error.response?.data?.message || "Something went wrong");
    }

    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;

    try {
      await deleteProduct(id);
      setMessage("Product deleted successfully");
    } catch (error) {
      setMessage(error.response?.data?.message || "Delete failed");
    }
  };

  return (
    <div className="admin-dashboard-stack">
      <div className="admin-page-header">
        <div>
          <span className="profile-kicker">Catalog manager</span>
          <h1 className="section-title">Product Management</h1>
          <p className="section-subtitle">
            Add, edit and manage all products from a responsive admin workspace.
          </p>
        </div>
      </div>

      {message && <div className="compare-banner">{message}</div>}

      <section className="admin-panel-surface">
        <div className="panel-head">
          <h2>{editingId ? "Edit Product" : "Add Product"}</h2>
          <span>{products.length} products</span>
        </div>

        <form className="admin-form-grid" onSubmit={handleSubmit}>
          <input
            name="title"
            placeholder="Product Title"
            value={form.title}
            onChange={handleChange}
          />

          <select name="category" value={form.category} onChange={handleChange}>
            <option value="">Select Category</option>
            {categories.map((category) => (
              <option key={category._id} value={category.name}>
                {category.name}
              </option>
            ))}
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
            placeholder="Reviews"
            value={form.reviews}
            onChange={handleChange}
          />

          <input
            name="stock"
            placeholder="Stock Quantity"
            value={form.stock}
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
            placeholder="Badge (New / Best Seller)"
            value={form.badge}
            onChange={handleChange}
          />

          <input
            name="discount"
            placeholder="Discount (%)"
            value={form.discount}
            onChange={handleChange}
          />

          <textarea
            rows="5"
            name="description"
            placeholder="Product Description"
            value={form.description}
            onChange={handleChange}
          />

          <button type="submit" className="checkout-btn" disabled={loading}>
            {loading
              ? editingId
                ? "Updating..."
                : "Adding..."
              : editingId
                ? "Update Product"
                : "Add Product"}
          </button>
        </form>
      </section>

      <section className="admin-panel-surface">
        <div className="panel-head">
          <h2>All Products</h2>
          <span>{products.length} items</span>
        </div>

        <div className="admin-products-list">
          {products.map((product) => (
            <div key={product._id} className="admin-product-row">
              <img src={product.image} alt={product.title} />

              <div className="admin-product-copy">
                <h4>{product.title}</h4>
                <p>{product.category}</p>
                <small>₹{Number(product.price).toLocaleString("en-IN")}</small>
                <small>★ {product.rating}</small>
                <small>Stock: {product.stock}</small>
              </div>

              <div className="admin-actions">
                <button
                  type="button"
                  className="small-btn edit-btn"
                  onClick={() => handleEdit(product)}
                >
                  Edit
                </button>

                <button
                  type="button"
                  className="small-btn delete-btn"
                  onClick={() => handleDelete(product._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
