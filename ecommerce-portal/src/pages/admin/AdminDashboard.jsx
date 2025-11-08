import { useEffect, useState } from 'react';
import { apiRequest } from '../../services/apiClient.js';
import { useAuth } from '../../context/AuthContext.jsx';
import '../../styles/dashboard.css';
import '../../styles/forms.css';

export function AdminDashboard() {
  const { authState } = useAuth();
  const [vendors, setVendors] = useState([]);
  const [products, setProducts] = useState([]);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [blacklistForm, setBlacklistForm] = useState({ type: 'user', id: '', reason: '' });

  const token = authState?.token;

  useEffect(() => {
    const load = async () => {
      try {
        const [vendorData, productData] = await Promise.all([
          apiRequest('/admin/vendors', { token }),
          apiRequest('/products', { token }),
        ]);
        setVendors(vendorData);
        setProducts(productData);
      } catch (err) {
        setError(err.message);
      }
    };

    load();
  }, [token]);

  const handleBlacklist = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');
    try {
      if (blacklistForm.type === 'user') {
        await apiRequest('/admin/blacklist/user', {
          method: 'POST',
          token,
          body: { userId: blacklistForm.id, reason: blacklistForm.reason },
        });
        setMessage('User blacklisted successfully.');
      } else {
        await apiRequest('/admin/blacklist/product', {
          method: 'POST',
          token,
          body: { productId: blacklistForm.id, reason: blacklistForm.reason },
        });
        setMessage('Product blacklisted successfully.');
      }
      setBlacklistForm({ type: 'user', id: '', reason: '' });
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteProduct = async (productId) => {
    setError('');
    setMessage('');
    try {
      await apiRequest(`/admin/products/${productId}`, {
        method: 'DELETE',
        token,
      });
      setProducts((prev) => prev.filter((product) => product.productId !== productId));
      setMessage('Product removed successfully.');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="dashboard-grid">
      <section className="card">
        <h3>Vendors</h3>
        {vendors.length === 0 ? (
          <p>No vendors registered yet.</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Company</th>
                  <th>Phone</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {vendors.map((vendor) => (
                  <tr key={vendor.vendorId}>
                    <td>{vendor.name}</td>
                    <td>{vendor.email}</td>
                    <td>{vendor.company}</td>
                    <td>{vendor.phone}</td>
                    <td>{vendor.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="card">
        <h3>All Products</h3>
        {products.length === 0 ? (
          <p>No products available.</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Vendor</th>
                  <th>Tag</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.productId}>
                    <td>{product.name}</td>
                    <td>{product.vendorId}</td>
                    <td>{product.tag}</td>
                    <td>{product.status}</td>
                    <td>
                      <button type="button" onClick={() => handleDeleteProduct(product.productId)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="card">
        <h3>Blacklist</h3>
        <form className="form-grid" onSubmit={handleBlacklist}>
          <label>
            Type
            <select value={blacklistForm.type} onChange={(event) => setBlacklistForm((prev) => ({ ...prev, type: event.target.value }))}>
              <option value="user">User</option>
              <option value="product">Product</option>
            </select>
          </label>
          <label>
            ID
            <input value={blacklistForm.id} onChange={(event) => setBlacklistForm((prev) => ({ ...prev, id: event.target.value }))} required />
          </label>
          <label>
            Reason
            <textarea value={blacklistForm.reason} onChange={(event) => setBlacklistForm((prev) => ({ ...prev, reason: event.target.value }))} rows={3} />
          </label>
          <button type="submit">Blacklist</button>
        </form>
      </section>

      {message && <p>{message}</p>}
      {error && <p className="form-error">{error}</p>}
    </div>
  );
}

