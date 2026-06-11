import { MessageCircle } from 'lucide-react';
import { Draggable } from '@hello-pangea/dnd';
import { Task } from '../../types';
import Avatar from '../ui/Avatar';

const vibeIcon = {
  'on-fire': '🔥',
  vibing: '✨',
  chill: '😎',
  blocked: '🚫'
};

export default function TaskCard({ task, index, onOpen }: { task: Task; index: number; onOpen: (task: Task) => void }) {
  const formattedDate = task.dueDate
    ? new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    : 'No date';

  return (
    <Draggable draggableId={task._id} index={index}>
      {(provided, snapshot) => (
        <article
          className={`task-card ${task.vibe} ${snapshot.isDragging ? 'dragging' : ''}`}
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          onClick={() => onOpen(task)}
        >
          <div className="task-card-head">
            <span className={`priority ${task.priority}`} />
            <span>{vibeIcon[task.vibe]}</span>
            <span className="tag">{task.tags[0] ?? 'task'}</span>
          </div>
          <h4>{task.title}</h4>
          <p>{task.description}</p>
          <div className="task-card-foot">
            <Avatar label={task.assignee?.avatar ?? 'UN'} />
            <span>{formattedDate}</span>
            <span><MessageCircle size={14} /> {task.commentsCount ?? 0}</span>
          </div>
        </article>
      )}
    </Draggable>
  );
}
