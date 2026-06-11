import { X } from 'lucide-react';
import { useState } from 'react';
import { useBoardStore } from '../../store/boardStore';
import Button from '../ui/Button';

interface CreateProjectModalProps {
  open: boolean;
  onClose: () => void;
}

const COLORS = [
  '#F472B6', // pink
  '#A78BFA', // purple
  '#60A5FA', // blue
  '#34D399', // green
  '#FBBF24'  // amber
];

export default function CreateProjectModal({ open, onClose }: CreateProjectModalProps) {
  const { createProject } = useBoardStore();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [color, setColor] = useState(COLORS[0]);
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!name.trim()) return;

    setLoading(true);
    try {
      await createProject(name, description, color);
      setName('');
      setDescription('');
      setColor(COLORS[0]);
      onClose();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="voice-modal glass project-modal" onClick={(event) => event.stopPropagation()} style={{ padding: '24px' }}>
        <button className="drawer-close" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>
        <h2 style={{ marginBottom: '16px' }}>New Project</h2>
        <form onSubmit={handleSubmit} className="project-form">
          <label className="drawer-label">
            Project Name
            <input
              type="text"
              placeholder="e.g. Launch Studio"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="glass-input"
              style={{
                width: '100%',
                padding: '10px 14px',
                borderRadius: '12px',
                border: '1px solid rgba(0, 0, 0, 0.08)',
                background: 'rgba(255, 255, 255, 0.5)',
                marginTop: '6px',
                marginBottom: '16px'
              }}
            />
          </label>
          <label className="drawer-label">
            Description
            <textarea
              placeholder="What is this project about?"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="glass-input"
              style={{
                width: '100%',
                padding: '10px 14px',
                borderRadius: '12px',
                border: '1px solid rgba(0, 0, 0, 0.08)',
                background: 'rgba(255, 255, 255, 0.5)',
                marginTop: '6px',
                marginBottom: '16px',
                height: '80px',
                resize: 'none'
              }}
            />
          </label>
          <div style={{ marginBottom: '20px' }}>
            <span style={{ fontSize: '14px', color: 'var(--text-secondary)', display: 'block', marginBottom: '8px' }}>
              Accent Color
            </span>
            <div style={{ display: 'flex', gap: '10px' }}>
              {COLORS.map((c) => (
                <button
                  type="button"
                  key={c}
                  onClick={() => setColor(c)}
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    backgroundColor: c,
                    border: color === c ? '2px solid #1A1A1A' : 'none',
                    cursor: 'pointer',
                    transform: color === c ? 'scale(1.1)' : 'none',
                    transition: 'all 0.15s'
                  }}
                  aria-label={`Select color ${c}`}
                />
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
            <Button type="button" variant="ghost" onClick={onClose} disabled={loading}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? 'Creating...' : 'Create Project'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
