import { motion } from 'framer-motion';
import { Settings, UserPlus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import KanbanBoard from '../components/board/KanbanBoard';
import AppShell from '../components/layout/AppShell';
import Topbar from '../components/layout/Topbar';
import TaskDrawer from '../components/task/TaskDrawer';
import VoiceButton from '../components/voice/VoiceButton';
import VoiceModal from '../components/voice/VoiceModal';
import { useSocket } from '../hooks/useSocket';
import Avatar from '../components/ui/Avatar';
import Button from '../components/ui/Button';
import { useBoardStore } from '../store/boardStore';

export default function BoardPage() {
  const { projectId } = useParams<{ projectId: string }>();
  const { currentProject, fetchProject, fetchTasks, loading } = useBoardStore();
  const [voiceOpen, setVoiceOpen] = useState(false);

  useSocket(projectId);

  useEffect(() => {
    if (projectId) {
      fetchProject(projectId);
      fetchTasks(projectId);
    }
  }, [projectId, fetchProject, fetchTasks]);

  if (loading || !currentProject) {
    return (
      <AppShell>
        <div className="page auth-page" style={{ height: '70vh' }}>
          <div className="orb" style={{ width: 80, height: 80 }} />
          <p style={{ marginTop: '20px', color: 'var(--text-secondary)' }}>Loading project board...</p>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
        <Topbar title={currentProject.name} />
        <section className="board-header glass">
          <div>
            <div className="live-badge"><span /> Live</div>
            <h2>{currentProject.name}</h2>
            <p>{currentProject.description}</p>
          </div>
          <div className="board-actions">
            <div className="avatar-stack">
              {currentProject.members.map((member) => (
                <Avatar key={member.user._id} label={member.user.avatar} />
              ))}
            </div>
            <Button variant="ghost"><UserPlus size={16} /> Invite</Button>
            <button className="icon-button" aria-label="Project Settings"><Settings size={18} /></button>
          </div>
        </section>
        <KanbanBoard />
        <TaskDrawer />
        <VoiceButton onClick={() => setVoiceOpen(true)} />
        <VoiceModal open={voiceOpen} onClose={() => setVoiceOpen(false)} />
      </motion.div>
    </AppShell>
  );
}
