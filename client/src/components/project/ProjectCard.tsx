import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Project } from '../../types';
import Avatar from '../ui/Avatar';

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link className="project-card glass" style={{ borderLeftColor: project.color }} to={`/board/${project._id}`}>
      <div className="project-top">
        <div>
          <h3>{project.name}</h3>
          <p>{project.description}</p>
        </div>
        <ArrowRight size={18} />
      </div>
      <div className="project-meta">
        <div className="avatar-stack">
          {project.members.map((member) => (
            <Avatar key={member.user._id} label={member.user.avatar} />
          ))}
        </div>
        <span>{project.taskCount ?? 0} tasks</span>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${project.progress ?? 0}%` }} />
      </div>
    </Link>
  );
}
