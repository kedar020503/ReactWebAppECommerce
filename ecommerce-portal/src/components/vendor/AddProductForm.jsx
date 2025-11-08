import { useState } from 'react';
import { apiRequest } from '../../services/apiClient.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { PRODUCT_TAGS } from '../../constants/productTags.js';

const defaultForm = {
  name: '',
  description: '',
  price: '',
  images: '',
  tag: PRODUCT_TAGS[0],
};

export function AddProductForm({ onCreated }) {
  const [form, setForm] = useState(defaultForm);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { authState } = useAuth();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      const payload = {
        name: form.name,
        description: form.description,
        price: parseFloat(form.price),
        images: form.images.split(',').map((url) => url.trim()).filter(Boolean),
        tag: form.tag,
      };

      const product = await apiRequest('/vendors/products', {
        method: 'POST',
        body: payload,
        token: authState?.token,
      });

      onCreated?.(product);
      setForm(defaultForm);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="form-grid" onSubmit={handleSubmit}>
      <label>
        Product Name
        <input name="name" value={form.name} onChange={handleChange} required />
      </label>
      <label>
        Description
        <textarea name="description" value={form.description} onChange={handleChange} rows={4} required />
      </label>
      <label>
        Price
        <input name="price" type="number" min="0" step="0.01" value={form.price} onChange={handleChange} required />
      </label>
      <label>
        Image URLs (comma separated)
        <input name="images" value={form.images} onChange={handleChange} placeholder="https://example.com/image.jpg" />
      </label>
      <label>
        Tag
        <select name="tag" value={form.tag} onChange={handleChange}>
          {PRODUCT_TAGS.map((tag) => (
            <option key={tag} value={tag}>
              {tag}
            </option>
          ))}
        </select>
      </label>
      {error && <p className="form-error">{error}</p>}
      <button type="submit" disabled={loading}>
        {loading ? 'Saving…' : 'Add Product'}
      </button>
    </form>
  );
}

