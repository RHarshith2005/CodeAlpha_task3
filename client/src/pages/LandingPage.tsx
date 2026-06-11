import { ArrowRight, Brain, Kanban, Mic } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import { useAuthStore } from '../store/authStore';

export default function LandingPage() {
  const navigate = useNavigate();
  const { guestLogin, isLoading } = useAuthStore();

  const handleSeeHowItWorks = async () => {
    try {
      await guestLogin();
      navigate('/dashboard');
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <motion.div className="page landing"
      initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}>
      <nav className="landing-nav">
        <Link to="/" className="brand"><span className="brand-dot" /> FlowSpace</Link>
        <Link to="/login">Sign in</Link>
      </nav>
      <section className="hero">
        <div className="orb hero-orb" />
        <h1>Your team. Your tasks. In flow.</h1>
        <p>AI-powered project management with voice commands. No friction.</p>
        <div className="hero-actions">
          <Link to="/register"><Button>Get started free <ArrowRight size={18} /></Button></Link>
          <Button variant="ghost" onClick={handleSeeHowItWorks} disabled={isLoading}>
            {isLoading ? 'Entering flow...' : 'See how it works'}
          </Button>
        </div>
      </section>
      <section className="features">
        {([
          [Kanban, 'Kanban board', 'Drag tasks through focused realtime workflows.'],
          [Mic, 'Voice tasks', 'Speak naturally and turn intent into assigned work.'],
          [Brain, 'AI decomposer', 'Break large tasks into clear next actions.']
        ] as const).map(([Icon, title, text]) => (
          <article className="feature-card glass" key={title}>
            <Icon size={24} />
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </section>
      <footer>FlowSpace © 2026</footer>
    </motion.div>
  );
}
