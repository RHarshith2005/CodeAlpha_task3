import { FolderKanban, LayoutDashboard, Plus, Settings } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useBoardStore } from '../../store/boardStore';
import Button from '../ui/Button';
import CreateProjectModal from '../project/CreateProjectModal';

export default function Sidebar() {
  const { projects, fetchProjects } = useBoardStore();
  const [createOpen, setCreateOpen] = useState(false);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  return (
    <aside className="sidebar">
      <Link to="/dashboard" className="brand">
        <span className="brand-dot" />
        <span>FlowSpace</span>
      </Link>
      <nav className="side-nav">
        <NavLink to="/dashboard"><LayoutDashboard size={18} /> Dashboard</NavLink>
        <NavLink to="/settings"><Settings size={18} /> Settings</NavLink>
      </nav>
      <div className="side-section">
        <div className="side-label">Projects</div>
        {projects.map((project) => (
          <NavLink to={`/board/${project._id}`} key={project._id} className="project-link">
            <FolderKanban size={16} />
            {project.name}
          </NavLink>
        ))}
      </div>
      <Button className="new-project" onClick={() => setCreateOpen(true)}><Plus size={16} /> New Project</Button>
      <CreateProjectModal open={createOpen} onClose={() => setCreateOpen(false)} />
    </aside>
  );
}
