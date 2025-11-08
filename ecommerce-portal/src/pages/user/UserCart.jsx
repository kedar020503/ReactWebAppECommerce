import { useEffect, useState } from 'react';
import { apiRequest } from '../../services/apiClient.js';
import { useAuth } from '../../context/AuthContext.jsx';
import '../../styles/catalog.css';
import '../../styles/forms.css';

export function UserCart() {
  const { authState } = useAuth();
  const [cartItems, setCartItems] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      if (!authState || authState.role !== 'user') {
        setError('Please log in as a user to view your cart.');
        setLoading(false);
        return;
      }
      try {
        const [user, allProducts] = await Promise.all([
          apiRequest('/users/me', { token: authState.token }),
          apiRequest('/products'),
        ]);
        setCartItems(user.cart || []);
        setProducts(allProducts);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [authState]);

  if (loading) {
    return <p>Loading cart…</p>;
  }

  if (error) {
    return <p className="form-error">{error}</p>;
  }

  if (!cartItems.length) {
    return <p>Your cart is empty.</p>;
  }

  const itemsWithProductData = cartItems
    .map((item) => {
      const product = products.find((p) => p.productId === item.productId);
      return {
        ...item,
        product,
      };
    })
    .filter((item) => item.product);

  const total = itemsWithProductData.reduce((sum, item) => sum + (item.product?.price || 0), 0);

  return (
    <section className="card">
      <h3>Your Cart</h3>
      <div className="product-grid">
        {itemsWithProductData.map((item) => (
          <article key={`${item.productId}-${item.addedAt}`} className="product-card">
            <div className="product-info">
              <h4>{item.product.name}</h4>
              <p className="product-price">${item.product.price?.toFixed(2)}</p>
              <p className="product-description">Added on {new Date(item.addedAt).toLocaleString()}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="cart-summary">
        <span>Total</span>
        <strong>${total.toFixed(2)}</strong>
      </div>
    </section>
  );
}

