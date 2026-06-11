import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuthStore } from '../store/authStore';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, isLoading, error, clearError } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch {
      // error is set in store
    }
  };

  return (
    <motion.div className="page auth-page"
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}>
      <form className="glass auth-card" onSubmit={handleSubmit}>
        <div className="orb auth-orb" />
        <h1>Welcome back</h1>
        <p>Sign in to your workspace</p>
        {error && <div className="error-msg">{error}</div>}
        <input className="input" type="email" placeholder="Email" required
          value={email} onChange={e => { setEmail(e.target.value); clearError(); }} />
        <input className="input" type="password" placeholder="Password" required
          value={password} onChange={e => { setPassword(e.target.value); clearError(); }} />
        <div className="auth-row">
          <label style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
            <input type="checkbox" /> Remember me
          </label>
          <a href="#">Forgot password?</a>
        </div>
        <button className="btn btn-primary full" type="submit" disabled={isLoading}>
          {isLoading ? 'Signing in...' : 'Sign in'}
        </button>
        <span className="divider">or continue with</span>
        <button type="button" className="btn btn-ghost full" onClick={() => {}}>
          Google
        </button>
        <p>Don't have an account? <Link to="/register">Create one</Link></p>
      </form>
    </motion.div>
  );
}
