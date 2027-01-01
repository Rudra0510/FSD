import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../../../layouts/AuthLayout';
import { Alert } from '../../../components/Alert';
import { Button } from '../../../components/Button';
import { useAuth } from '../../../hooks/useAuth';
import { useToast } from '../../../hooks/useToast';
import { isValidEmail } from '../../../utils/validators';

export function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValidEmail(form.email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!form.password) {
      setError('Please enter your password.');
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      const user = await login(form);
      showToast(`Welcome back, ${user.name}!`, 'success');
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout>
      <div className="auth-card">
        <div className="auth-mobile-brand">
          <span className="brand-mark">CC</span>
          <span>CampusConnect</span>
        </div>

        <h2 className="auth-card-title">
          Welcome <span className="text-gradient">back</span>
        </h2>
        <p className="auth-card-subtitle">Sign in to access your CampusConnect workspace.</p>

        {error && (
          <div className="mb-4">
            <Alert variant="error" message={error} onClose={() => setError('')} />
          </div>
        )}

        <form className="form-stack" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label className="form-label" htmlFor="login-email">
              College Email <span className="required">*</span>
            </label>
            <input
              id="login-email"
              name="email"
              type="email"
              className="form-input"
              placeholder="you@college.edu"
              value={form.email}
              onChange={handleChange}
              autoComplete="email"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="login-password">
              Password <span className="required">*</span>
            </label>
            <input
              id="login-password"
              name="password"
              type="password"
              className="form-input"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              autoComplete="current-password"
              required
            />
          </div>

          <Button type="submit" fullWidth disabled={submitting}>
            {submitting ? 'Signing in...' : 'Sign In'}
          </Button>
        </form>

        <p className="auth-switch">
          New to CampusConnect? <Link to="/register">Create a student account</Link>
        </p>

        <div className="demo-box">
          <strong>Demo accounts:</strong>
          <div className="mt-1">Admin: admin@campusconnect.edu / Password123!</div>
          <div>Student: ananya@campusconnect.edu / Password123!</div>
        </div>
      </div>
    </AuthLayout>
  );
}
