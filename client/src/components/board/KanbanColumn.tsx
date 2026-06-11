import { Plus } from 'lucide-react';
import { Droppable } from '@hello-pangea/dnd';
import { Column, Task } from '../../types';
import TaskCard from './TaskCard';

export default function KanbanColumn({ column, tasks, onOpen }: { column: Column; tasks: Task[]; onOpen: (task: Task) => void }) {
  return (
    <section className="kanban-column glass">
      <div className="column-head">
        <div>
          <h3>{column.title}</h3>
          <span>{tasks.length} tasks</span>
        </div>
        <button className="mini-button" aria-label="Add task"><Plus size={16} /></button>
      </div>
      <Droppable droppableId={column.id}>
        {(provided) => (
          <div className="task-list" ref={provided.innerRef} {...provided.droppableProps}>
            {tasks.map((task, index) => <TaskCard key={task._id} task={task} index={index} onOpen={onOpen} />)}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </section>
  );
}
