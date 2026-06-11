import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuthStore } from '../store/authStore';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [localError, setLocalError] = useState('');
  const { register, isLoading, error, clearError } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (password !== confirm) {
      setLocalError('Passwords do not match');
      return;
    }
    if (password.length < 6) {
      setLocalError('Password must be at least 6 characters');
      return;
    }
    setLocalError('');
    try {
      await register(name, email, password);
      navigate('/dashboard');
    } catch {
      // error set in store
    }
  };

  const displayError = localError || error;

  return (
    <motion.div className="page auth-page"
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}>
      <form className="glass auth-card" onSubmit={handleSubmit}>
        <div className="orb auth-orb" />
        <h1>Create account</h1>
        <p>Start managing projects in flow</p>
        {displayError && <div className="error-msg">{displayError}</div>}
        <input className="input" type="text" placeholder="Full name" required
          value={name} onChange={e => { setName(e.target.value); clearError(); setLocalError(''); }} />
        <input className="input" type="email" placeholder="Email" required
          value={email} onChange={e => { setEmail(e.target.value); clearError(); setLocalError(''); }} />
        <input className="input" type="password" placeholder="Password" required
          value={password} onChange={e => { setPassword(e.target.value); clearError(); setLocalError(''); }} />
        <input className="input" type="password" placeholder="Confirm password" required
          value={confirm} onChange={e => { setConfirm(e.target.value); setLocalError(''); }} />
        <button className="btn btn-primary full" type="submit" disabled={isLoading}>
          {isLoading ? 'Creating account...' : 'Create account'}
        </button>
        <span className="divider">or continue with</span>
        <button type="button" className="btn btn-ghost full" onClick={() => {}}>
          Google
        </button>
        <p>Already have an account? <Link to="/login">Sign in</Link></p>
      </form>
    </motion.div>
  );
}
