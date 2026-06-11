import { motion } from 'framer-motion';
import { Calendar, Send, Trash2, X } from 'lucide-react';
import { useEffect, useState, FormEvent } from 'react';
import { useBoardStore } from '../../store/boardStore';
import { commentService } from '../../services/commentService';
import { Comment } from '../../types';
import Button from '../ui/Button';
import Avatar from '../ui/Avatar';
import { api } from '../../services/api';

export default function TaskDrawer() {
  const { selectedTask, setSelectedTask, updateTask, completeTask, deleteTask, currentProject } = useBoardStore();
  const [subtasks, setSubtasks] = useState<string[]>([]);
  const [comments, setComments] = useState<Comment[]>([]);
  const [commentText, setCommentText] = useState('');
  const [decomposing, setDecomposing] = useState(false);

  useEffect(() => {
    if (selectedTask?._id) {
      // Load comments
      commentService.list(selectedTask._id)
        .then((r) => setComments(r.data))
        .catch((e) => console.error(e));
      
      // Reset subtasks
      setSubtasks([]);
    }
  }, [selectedTask?._id]);

  if (!selectedTask) return null;

  const handleStatusChange = async (columnId: string) => {
    if (columnId === 'done') {
      try {
        const xp = await completeTask(selectedTask._id);
        // Display toast or feedback
        alert(`🎉 Task completed! +${xp} XP gained!`);
      } catch (error) {
        console.error(error);
      }
    } else {
      updateTask(selectedTask._id, { columnId });
    }
  };

  const handleDecompose = async () => {
    setDecomposing(true);
    try {
      const { data } = await api.post('/ai/decompose-task', {
        taskTitle: selectedTask.title,
        description: selectedTask.description
      });
      setSubtasks(data.subtasks || []);
    } catch (error) {
      console.error(error);
      // Fallback
      setSubtasks([
        `Clarify acceptance criteria for ${selectedTask.title}`,
        'Assign owner and due date',
        'Ship first implementation pass',
        'Review with project members'
      ]);
    } finally {
      setDecomposing(false);
    }
  };

  const handleAddComment = async (event: FormEvent) => {
    event.preventDefault();
    if (!commentText.trim()) return;

    try {
      const { data } = await commentService.create({
        task: selectedTask._id,
        content: commentText,
        mentions: []
      });
      setComments((prev) => [...prev, data]);
      setCommentText('');
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      await deleteTask(selectedTask._id);
      setSelectedTask(null);
    }
  };

  // Format date for the input fields
  const getFormattedDateVal = () => {
    if (!selectedTask.dueDate) return '';
    try {
      return new Date(selectedTask.dueDate).toISOString().split('T')[0];
    } catch {
      return '';
    }
  };

  return (
    <div className="drawer-overlay" onClick={() => setSelectedTask(null)}>
      <motion.aside className="task-drawer glass" initial={{ x: 480 }} animate={{ x: 0 }} exit={{ x: 480 }} onClick={(event) => event.stopPropagation()}>
        <button className="drawer-close" onClick={() => setSelectedTask(null)}><X size={20} /></button>
        <input 
          className="drawer-title" 
          value={selectedTask.title} 
          onChange={(event) => updateTask(selectedTask._id, { title: event.target.value })} 
        />
        <div className="drawer-grid">
          <label>
            Status
            <select value={selectedTask.columnId} onChange={(event) => handleStatusChange(event.target.value)}>
              <option value="todo">To Do</option>
              <option value="progress">In Progress</option>
              <option value="review">In Review</option>
              <option value="done">Done</option>
            </select>
          </label>
          <label>
            Priority
            <select 
              value={selectedTask.priority} 
              onChange={(event) => updateTask(selectedTask._id, { priority: event.target.value as any })}
            >
              <option value="urgent">urgent</option>
              <option value="high">high</option>
              <option value="medium">medium</option>
              <option value="low">low</option>
            </select>
          </label>
          <label>
            Vibe
            <select 
              value={selectedTask.vibe} 
              onChange={(event) => updateTask(selectedTask._id, { vibe: event.target.value as any })}
            >
              <option value="on-fire">🔥 On Fire</option>
              <option value="vibing">✨ Vibing</option>
              <option value="chill">😎 Chill</option>
              <option value="blocked">🚫 Blocked</option>
            </select>
          </label>
          <label>
            Assignee
            <select
              value={selectedTask.assignee?._id ?? ''}
              onChange={(event) => {
                const selectedMember = currentProject?.members.find((m) => m.user._id === event.target.value);
                updateTask(selectedTask._id, { assignee: selectedMember ? selectedMember.user : null });
              }}
            >
              <option value="">Unassigned</option>
              {currentProject?.members.map((m) => (
                <option key={m.user._id} value={m.user._id}>{m.user.name}</option>
              ))}
            </select>
          </label>
          <label style={{ gridColumn: 'span 2' }}>
            Due Date
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '6px' }}>
              <Calendar size={16} style={{ color: 'var(--text-secondary)' }} />
              <input
                type="date"
                value={getFormattedDateVal()}
                onChange={(event) => updateTask(selectedTask._id, { dueDate: event.target.value || null })}
                style={{
                  border: '1px solid rgba(0, 0, 0, 0.08)',
                  background: 'rgba(255, 255, 255, 0.5)',
                  padding: '6px 12px',
                  borderRadius: '10px',
                  outline: 'none',
                  fontSize: '14px',
                  fontFamily: 'inherit',
                  width: '100%'
                }}
              />
            </div>
          </label>
        </div>
        <label className="drawer-label">
          Description
          <textarea 
            value={selectedTask.description} 
            onChange={(event) => updateTask(selectedTask._id, { description: event.target.value })} 
          />
        </label>
        <div className="tag-row">
          {selectedTask.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
        </div>
        <Button onClick={handleDecompose} disabled={decomposing}>
          {decomposing ? 'Decomposing task...' : '✨ Break into subtasks'}
        </Button>
        {subtasks.length > 0 && (
          <div className="checklist">
            {subtasks.map((item) => (
              <label key={item}>
                <input type="checkbox" /> {item}
              </label>
            ))}
          </div>
        )}
        <div className="activity">
          <h3>Activity</h3>
          <div style={{ maxHeight: '200px', overflowY: 'auto', marginBottom: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {comments.length === 0 ? (
              <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>No comments yet.</p>
            ) : (
              comments.map((comment) => (
                <div className="comment" key={comment._id} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  <Avatar label={comment.author?.avatar ?? 'UN'} />
                  <div>
                    <strong style={{ fontSize: '13px' }}>{comment.author?.name}</strong>
                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: '2px 0 0 0' }}>{comment.content}</p>
                  </div>
                </div>
              ))
            )}
          </div>
          <form className="comment-box" onSubmit={handleAddComment}>
            <input 
              placeholder="Write a comment or @mention" 
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
            />
            <button type="submit"><Send size={16} /></button>
          </form>
        </div>
        <button className="delete-task" onClick={handleDelete}><Trash2 size={16} /> Delete task</button>
      </motion.aside>
    </div>
  );
}
