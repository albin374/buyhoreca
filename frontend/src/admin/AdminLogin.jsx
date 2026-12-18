import { useState } from 'react';
import { Lock, Mail, ArrowRight, ArrowLeft, ShieldCheck } from 'lucide-react';
import { adminApi, setStoredToken } from './adminApi';

export default function AdminLogin({ onSuccess, onBackToStore }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await adminApi.login(email, password);
      setStoredToken(data.token);
      onSuccess(data.admin);
    } catch (err) {
      setError(
        err.message ||
          'Could not sign in. Make sure the backend server is running on port 5000.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <img
          src="/images/buyhoreca-logo-header.png"
          alt="BuyHoReCa"
          className="admin-login-logo"
        />

        <div className="admin-login-badge">
          <ShieldCheck size={15} strokeWidth={2.2} />
          <span>Admin Portal</span>
        </div>

        <h1 className="admin-login-title">Sign in to Dashboard</h1>
        <p className="admin-login-subtitle">
          Manage categories, products, orders, enquiries, and brands.
        </p>

        {error && (
          <div className="admin-alert-error" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="admin-login-form">
          <label className="admin-field">
            <span>Email Address</span>
            <div className="admin-input-wrap">
              <Mail size={16} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="admin@buyhoreca.com"
              />
            </div>
          </label>

          <label className="admin-field">
            <span>Password</span>
            <div className="admin-input-wrap">
              <Lock size={16} />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
              />
            </div>
          </label>

          <button
            type="submit"
            className="admin-btn-primary is-full"
            disabled={loading}
          >
            <span>{loading ? 'Signing in...' : 'Sign In'}</span>
            <ArrowRight size={16} />
          </button>
        </form>

        <div className="admin-login-footer">
          <button
            type="button"
            className="admin-link-btn"
            onClick={onBackToStore}
          >
            <ArrowLeft size={14} />
            <span>Back to Storefront</span>
          </button>
        </div>
      </div>
    </div>
  );
}
