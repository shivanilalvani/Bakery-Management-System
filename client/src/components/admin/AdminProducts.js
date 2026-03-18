import React, { useEffect, useState } from "react";
import axios from "axios";
import { getToken } from "../../utils/auth";

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    category: "",
    description: "",
    price: "",
    stock: "",
  });
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");

  const fetchProducts = async () => {
    try {
      const res = await axios.get("https://bakery-management-system-mq4i.onrender.com/api/products", {
        headers: { "x-auth-token": getToken() },
      });
      setProducts(res.data);
    } catch {
      setError("Failed to load products");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const resetForm = () => {
    setForm({ name: "", category: "", description: "", price: "", stock: "" });
    setEditing(null);
    setError("");
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await axios.put(
          `https://bakery-management-system-mq4i.onrender.com/api/products/${editing._id}`,
          form,
          { headers: { "x-auth-token": getToken() } }
        );
      } else {
        await axios.post("https://bakery-management-system-mq4i.onrender.com/api/products", form, {
          headers: { "x-auth-token": getToken() },
        });
      }
      resetForm();
      fetchProducts();
    } catch {
      setError("Error saving product");
    }
  };

  const onEdit = (product) => {
    setForm({
      name: product.name,
      category: product.category,
      description: product.description,
      price: product.price,
      stock: product.stock,
    });
    setEditing(product);
  };

  const onDelete = async (id) => {
    if (!window.confirm("Delete product?")) return;
    try {
      await axios.delete(`https://bakery-management-system-mq4i.onrender.com/api/products/${id}`, {
        headers: { "x-auth-token": getToken() },
      });
      fetchProducts();
    } catch {
      setError("Failed to delete");
    }
  };

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-2xl mb-4">Manage Products</h2>
      <form onSubmit={onSubmit} className="space-y-3 mb-6">
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={onChange}
          placeholder="Name"
          className="border p-2 w-full"
          required
        />
        <input
          type="text"
          name="category"
          value={form.category}
          onChange={onChange}
          placeholder="Category"
          className="border p-2 w-full"
          required
        />
        <textarea
          name="description"
          value={form.description}
          onChange={onChange}
          placeholder="Description"
          className="border p-2 w-full"
        />
        <input
          type="number"
          name="price"
          value={form.price}
          onChange={onChange}
          placeholder="Price"
          className="border p-2 w-full"
          required
          min="0"
          step="0.01"
        />
        <input
          type="number"
          name="stock"
          value={form.stock}
          onChange={onChange}
          placeholder="Stock"
          className="border p-2 w-full"
          required
          min="0"
        />
        <div>
          <button
            type="submit"
            className="bg-blue-600 text-white py-2 px-6 rounded"
          >
            {editing ? "Update" : "Add"} Product
          </button>
          {editing && (
            <button
              type="button"
              onClick={resetForm}
              className="ml-4 py-2 px-6 border"
            >
              Cancel
            </button>
          )}
        </div>
        {error && <p className="text-red-600 mt-2">{error}</p>}
      </form>

      <h3 className="text-xl mb-2">Product List</h3>
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-4 py-2">Name</th>
            <th className="border px-4 py-2">Category</th>
            <th className="border px-4 py-2">Price</th>
            <th className="border px-4 py-2">Stock</th>
            <th className="border px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.length === 0 && (
            <tr>
              <td colSpan="5" className="text-center p-4">
                No products available
              </td>
            </tr>
          )}
          {products.map((prod) => (
            <tr key={prod._id} className="hover:bg-gray-50">
              <td className="border px-4 py-2">{prod.name}</td>
              <td className="border px-4 py-2">{prod.category}</td>
              <td className="border px-4 py-2">${prod.price.toFixed(2)}</td>
              <td className="border px-4 py-2">{prod.stock}</td>
              <td className="border px-4 py-2 space-x-2">
                <button
                  onClick={() => onEdit(prod)}
                  className="text-blue-600 underline"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(prod._id)}
                  className="text-red-600 underline"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminProducts;
