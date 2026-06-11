import { DragDropContext, DropResult } from '@hello-pangea/dnd';
import { Plus } from 'lucide-react';
import { useBoardStore } from '../../store/boardStore';
import KanbanColumn from './KanbanColumn';

export default function KanbanBoard() {
  const { columns, tasks, moveTask, setSelectedTask } = useBoardStore();

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    moveTask(result.draggableId, result.destination.droppableId, result.destination.index);
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="kanban-board">
        {columns.map((column) => (
          <KanbanColumn
            key={column.id}
            column={column}
            tasks={tasks.filter((task) => task.columnId === column.id).sort((a, b) => a.order - b.order)}
            onOpen={setSelectedTask}
          />
        ))}
        <button className="add-column glass"><Plus size={18} /> Add Column</button>
      </div>
    </DragDropContext>
  );
}
