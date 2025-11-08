import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiRequest } from '../../services/apiClient.js';
import { useAuth } from '../../context/AuthContext.jsx';
import '../../styles/forms.css';

export function VendorLogin() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ email: '', password: '' });
  const [registerForm, setRegisterForm] = useState({
    name: '',
    email: '',
    password: '',
    company: '',
    phone: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    if (mode === 'login') {
      setForm((prev) => ({ ...prev, [name]: value }));
    } else {
      setRegisterForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleLogin = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await apiRequest('/vendors/login', {
        method: 'POST',
        body: form,
      });
      login({ role: 'vendor', token: response.token, profile: response });
      navigate('/vendor/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await apiRequest('/vendors/register', {
        method: 'POST',
        body: registerForm,
      });
      login({ role: 'vendor', token: response.token, profile: response });
      navigate('/vendor/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-card">
      <h2>{mode === 'login' ? 'Vendor Login' : 'Vendor Registration'}</h2>
      <div className="form-toggle">
        <button type="button" className={mode === 'login' ? 'active' : ''} onClick={() => setMode('login')}>
          Sign in
        </button>
        <button type="button" className={mode === 'register' ? 'active' : ''} onClick={() => setMode('register')}>
          Create account
        </button>
      </div>

      {mode === 'login' ? (
        <form onSubmit={handleLogin} className="form-grid">
          <label>
            Email
            <input type="email" name="email" value={form.email} onChange={handleChange} required />
          </label>
          <label>
            Password
            <input type="password" name="password" value={form.password} onChange={handleChange} required />
          </label>
          {error && <p className="form-error">{error}</p>}
          <button type="submit" disabled={loading}>
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
      ) : (
        <form onSubmit={handleRegister} className="form-grid">
          <label>
            Contact Name
            <input name="name" value={registerForm.name} onChange={handleChange} required />
          </label>
          <label>
            Business Email
            <input type="email" name="email" value={registerForm.email} onChange={handleChange} required />
          </label>
          <label>
            Password
            <input type="password" name="password" value={registerForm.password} onChange={handleChange} required />
          </label>
          <label>
            Company Name
            <input name="company" value={registerForm.company} onChange={handleChange} required />
          </label>
          <label>
            Phone
            <input name="phone" value={registerForm.phone} onChange={handleChange} required />
          </label>
          {error && <p className="form-error">{error}</p>}
          <button type="submit" disabled={loading}>
            {loading ? 'Creating…' : 'Create account'}
          </button>
        </form>
      )}
    </div>
  );
}

