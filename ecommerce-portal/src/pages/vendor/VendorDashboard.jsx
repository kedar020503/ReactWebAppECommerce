import { useEffect, useState } from 'react';
import { apiRequest } from '../../services/apiClient.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { AddProductForm } from '../../components/vendor/AddProductForm.jsx';
import '../../styles/forms.css';
import '../../styles/dashboard.css';

export function VendorDashboard() {
  const { authState } = useAuth();
  const [products, setProducts] = useState([]);
  const [insights, setInsights] = useState({ totalOrders: 0, totalRevenue: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchData = async () => {
    try {
      const [productData, insightData] = await Promise.all([
        apiRequest('/vendors/products', { token: authState?.token }),
        apiRequest('/vendors/insights', { token: authState?.token }),
      ]);
      setProducts(productData);
      setInsights(insightData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleProductCreated = (product) => {
    setProducts((prev) => [product, ...prev]);
  };

  return (
    <div className="dashboard-grid">
      <section className="card">
        <h3>Add New Product</h3>
        <AddProductForm onCreated={handleProductCreated} />
      </section>

      <section className="card">
        <h3>Sales Insights</h3>
        {loading ? (
          <p>Loading insights…</p>
        ) : (
          <div className="insights-grid">
            <div>
              <span className="insight-label">Total Orders</span>
              <span className="insight-value">{insights.totalOrders}</span>
            </div>
            <div>
              <span className="insight-label">Revenue</span>
              <span className="insight-value">${insights.totalRevenue.toFixed(2)}</span>
            </div>
          </div>
        )}
      </section>

      <section className="card">
        <h3>My Products</h3>
        {error && <p className="form-error">{error}</p>}
        {loading ? (
          <p>Loading products…</p>
        ) : products.length === 0 ? (
          <p>No products yet. Add your first product to get started.</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Tag</th>
                  <th>Price</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.productId}>
                    <td>{product.name}</td>
                    <td>{product.tag}</td>
                    <td>${product.price?.toFixed(2)}</td>
                    <td>{product.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

