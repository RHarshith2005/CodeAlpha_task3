import { AnimatePresence, motion } from 'framer-motion';
import { Check, Mic, Square } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useVoice } from '../../hooks/useVoice';
import { useBoardStore } from '../../store/boardStore';
import Button from '../ui/Button';
import { api } from '../../services/api';

type VoiceState = 'idle' | 'listening' | 'processing' | 'success' | 'error';

interface ParsedResponse {
  title: string;
  assignee: string | null;
  dueDate: string | null;
  priority: 'urgent' | 'high' | 'medium' | 'low';
  description: string | null;
}

export default function VoiceModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { transcript, isListening, startListening, stopListening, setTranscript } = useVoice();
  const [state, setState] = useState<VoiceState>('idle');
  const [parsedData, setParsedData] = useState<ParsedResponse | null>(null);
  const { currentProject, createTask } = useBoardStore();

  const assigneeUser = useMemo(() => {
    if (!parsedData?.assignee || !currentProject?.members) return null;
    const member = currentProject.members.find(
      (m) => m.user.name.toLowerCase() === parsedData.assignee?.toLowerCase()
    );
    return member ? member.user : null;
  }, [parsedData?.assignee, currentProject?.members]);

  useEffect(() => {
    if (isListening) setState('listening');
    if (!isListening && state === 'listening' && transcript) {
      setState('processing');
      // Call Claude voice parser API
      api.post('/ai/parse-voice', {
        transcript,
        projectId: currentProject?._id
      })
        .then((r) => {
          setParsedData(r.data);
          setState('success');
        })
        .catch((e) => {
          console.error(e);
          setState('error');
        });
    }
  }, [isListening, state, transcript, currentProject?._id]);

  const reset = () => {
    setState('idle');
    setTranscript('');
    setParsedData(null);
  };

  const create = async () => {
    if (!parsedData || !currentProject) return;
    try {
      await createTask({
        title: parsedData.title,
        description: parsedData.description ?? 'Created from voice command',
        project: currentProject._id,
        columnId: 'todo',
        assignee: assigneeUser,
        priority: parsedData.priority,
        vibe: 'vibing',
        dueDate: parsedData.dueDate,
        tags: ['voice'],
        order: 0,
        xp: parsedData.priority === 'urgent' ? 25 : 10
      });
      onClose();
      reset();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div className="voice-modal glass" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }}>
            <button className="drawer-close" onClick={onClose}>×</button>
            <div className={`voice-orb ${state}`}><Mic size={34} /></div>
            <h2>
              {state === 'listening' 
                ? 'Listening...' 
                : state === 'processing' 
                  ? 'Processing...' 
                  : state === 'success' 
                    ? 'Task created!' 
                    : state === 'error' 
                      ? "Couldn't understand" 
                      : 'Voice task'
              }
            </h2>
            <p className="voice-hint">Say something like: 'Create a task for Priya to finish the API by Thursday'</p>
            <div className="transcript">{transcript || 'Your transcript will appear here.'}</div>
            
            {state === 'success' && parsedData && (
              <div className="parsed-preview">
                <div><span>Title</span><strong>{parsedData.title}</strong></div>
                <div><span>Assignee</span><strong>{assigneeUser ? assigneeUser.name : (parsedData.assignee ?? 'Unassigned')}</strong></div>
                <div><span>Priority</span><strong>{parsedData.priority}</strong></div>
                {parsedData.dueDate && (
                  <div>
                    <span>Due Date</span>
                    <strong>{new Date(parsedData.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</strong>
                  </div>
                )}
              </div>
            )}
            
            <div className="voice-actions">
              {isListening ? (
                <Button onClick={stopListening}><Square size={16} /> Stop</Button>
              ) : state === 'success' ? (
                <>
                  <Button onClick={create}><Check size={16} /> Create Task</Button>
                  <Button variant="ghost" onClick={reset}>Edit</Button>
                </>
              ) : (
                <Button onClick={startListening}><Mic size={16} /> Start voice</Button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
