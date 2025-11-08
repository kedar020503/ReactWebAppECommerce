import { useEffect, useMemo, useState } from 'react';
import { apiRequest } from '../../services/apiClient.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { PRODUCT_TAGS } from '../../constants/productTags.js';
import '../../styles/dashboard.css';
import '../../styles/forms.css';
import '../../styles/catalog.css';

export function UserCatalog() {
  const { authState } = useAuth();
  const [products, setProducts] = useState([]);
  const [selectedTag, setSelectedTag] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [cartMessage, setCartMessage] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const data = await apiRequest('/products');
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const filteredProducts = useMemo(() => {
    if (selectedTag === 'all') {
      return products;
    }
    return products.filter((product) => product.tag === selectedTag);
  }, [products, selectedTag]);

  const handleAddToCart = async (productId) => {
    setCartMessage('');
    if (!authState || authState.role !== 'user') {
      setCartMessage('Please sign in as a user to add items to your cart.');
      return;
    }

    try {
      await apiRequest('/users/cart', {
        method: 'POST',
        body: { productId },
        token: authState.token,
      });
      setCartMessage('Item added to cart!');
    } catch (err) {
      setCartMessage(err.message);
    }
  };

  return (
    <section className="catalog">
      <div className="card">
        <h3>Products</h3>
        <div className="filters">
          <label>
            Filter by tag
            <select value={selectedTag} onChange={(event) => setSelectedTag(event.target.value)}>
              <option value="all">All</option>
              {PRODUCT_TAGS.map((tag) => (
                <option key={tag} value={tag}>
                  {tag}
                </option>
              ))}
            </select>
          </label>
        </div>
        {error && <p className="form-error">{error}</p>}
        {cartMessage && <p>{cartMessage}</p>}
        {loading ? (
          <p>Loading products…</p>
        ) : filteredProducts.length === 0 ? (
          <p>No products found.</p>
        ) : (
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <article key={product.productId} className="product-card">
                <div className="image-placeholder">{product.images?.[0] ? <img src={product.images[0]} alt={product.name} /> : <span>No image</span>}</div>
                <div className="product-info">
                  <h4>{product.name}</h4>
                  <p className="product-tag">{product.tag}</p>
                  <p className="product-price">${product.price?.toFixed(2)}</p>
                  <p className="product-description">{product.description}</p>
                </div>
                <button type="button" onClick={() => handleAddToCart(product.productId)}>
                  Add to cart
                </button>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

