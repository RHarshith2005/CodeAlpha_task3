import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import AppShell from '../components/layout/AppShell';
import Topbar from '../components/layout/Topbar';
import ProjectCard from '../components/project/ProjectCard';
import { useAuthStore } from '../store/authStore';
import { useBoardStore } from '../store/boardStore';
import CreateProjectModal from '../components/project/CreateProjectModal';
import { getUserLevel } from '../types';

export default function DashboardPage() {
  const user = useAuthStore((state) => state.user);
  const { projects, fetchProjects } = useBoardStore();
  const [createOpen, setCreateOpen] = useState(false);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  if (!user) {
    return (
      <div className="page auth-page">
        <div className="orb" style={{ width: 80, height: 80 }} />
        <p style={{ marginTop: '20px', color: 'var(--text-secondary)' }}>Loading your workspace...</p>
      </div>
    );
  }

  const { level, progress } = getUserLevel(user.xp);

  const stats = [
    ['Total Projects', projects.length.toString()],
    ['Tasks Due Today', '5'],
    ['Completed This Week', '24'],
    ['Your XP', user.xp.toString()]
  ];

  return (
    <AppShell>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
        <Topbar title="Dashboard" />
        <section className="dashboard-hero glass">
          <div>
            <span className="eyebrow">{level}</span>
            <h2>Good morning, {user.name}</h2>
            <p>Your team has 5 tasks ready for focused execution today.</p>
            <div className="xp-track">
              <motion.span 
                initial={{ width: 0 }} 
                animate={{ width: `${progress}%` }} 
                transition={{ duration: 0.8, ease: 'easeOut' }} 
              />
            </div>
          </div>
          <div className="orb dashboard-orb" />
        </section>
        <section className="stats-grid">
          {stats.map(([label, value], index) => (
            <motion.article className="stat-card glass" key={label} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}>
              <span>{label}</span>
              <strong>{value}</strong>
            </motion.article>
          ))}
        </section>
        <div className="section-head">
          <h2>Your Projects</h2>
          <button onClick={() => setCreateOpen(true)}><Plus size={16} /> New Project</button>
        </div>
        <section className="project-grid">
          {projects.map((project) => (
            <ProjectCard key={project._id} project={project} />
          ))}
          <article className="new-project-card" onClick={() => setCreateOpen(true)}>
            <Plus size={24} /> Create a new project
          </article>
        </section>
        <CreateProjectModal open={createOpen} onClose={() => setCreateOpen(false)} />
      </motion.div>
    </AppShell>
  );
}
