import { Column, Member, Project, Task } from '../types';

export const members: Member[] = [
  { _id: 'u1', name: 'Harshith', email: 'harshith@flowspace.app', avatar: 'HA', xp: 850 },
  { _id: 'u2', name: 'Priya', email: 'priya@flowspace.app', avatar: 'PR', xp: 550 },
  { _id: 'u3', name: 'Maya', email: 'maya@flowspace.app', avatar: 'MA', xp: 290 }
];

export const projects: Project[] = [
  {
    _id: 'p1',
    name: 'Launch Studio',
    description: 'Product launch workspace with voice-created tasks.',
    color: '#F472B6',
    owner: 'u1',
    members: [
      { user: members[0], role: 'owner' },
      { user: members[1], role: 'editor' },
      { user: members[2], role: 'editor' }
    ],
    columns: [
      { id: 'todo', title: 'To Do', order: 0 },
      { id: 'progress', title: 'In Progress', order: 1 },
      { id: 'review', title: 'In Review', order: 2 },
      { id: 'done', title: 'Done', order: 3 }
    ],
    createdAt: new Date().toISOString()
  },
  {
    _id: 'p2',
    name: 'Growth Ops',
    description: 'Weekly campaigns, analytics, and experiments.',
    color: '#60A5FA',
    owner: 'u1',
    members: [
      { user: members[0], role: 'owner' },
      { user: members[1], role: 'editor' }
    ],
    columns: [
      { id: 'todo', title: 'To Do', order: 0 },
      { id: 'progress', title: 'In Progress', order: 1 },
      { id: 'review', title: 'In Review', order: 2 },
      { id: 'done', title: 'Done', order: 3 }
    ],
    createdAt: new Date().toISOString()
  }
];

export const columns: Column[] = [
  { id: 'todo', title: 'To Do', order: 0 },
  { id: 'progress', title: 'In Progress', order: 1 },
  { id: 'review', title: 'In Review', order: 2 },
  { id: 'done', title: 'Done', order: 3 }
];

export const tasks: Task[] = [
  {
    _id: 'FS-102',
    title: 'Wire voice parser response preview',
    description: 'Render structured fields after transcript parsing.',
    project: 'p1',
    columnId: 'todo',
    assignee: members[1],
    createdBy: members[0],
    priority: 'high',
    vibe: 'vibing',
    dueDate: 'Today',
    tags: ['voice', 'ai'],
    order: 0,
    xp: 10,
    createdAt: new Date().toISOString()
  },
  {
    _id: 'FS-108',
    title: 'Fix login refresh token rotation',
    description: 'Ensure refresh tokens rotate on every session renewal.',
    project: 'p1',
    columnId: 'progress',
    assignee: members[0],
    createdBy: members[0],
    priority: 'urgent',
    vibe: 'on-fire',
    dueDate: 'Friday',
    tags: ['auth'],
    order: 0,
    xp: 25,
    createdAt: new Date().toISOString()
  },
  {
    _id: 'FS-113',
    title: 'Review dashboard XP level copy',
    description: 'Make level names feel motivating but focused.',
    project: 'p1',
    columnId: 'review',
    assignee: members[2],
    createdBy: members[0],
    priority: 'medium',
    vibe: 'chill',
    dueDate: 'Jun 7',
    tags: ['ux'],
    order: 0,
    xp: 10,
    createdAt: new Date().toISOString()
  },
  {
    _id: 'FS-120',
    title: 'Ship notification panel animation',
    description: 'Slide down from top-right with unread badges.',
    project: 'p1',
    columnId: 'done',
    assignee: members[1],
    createdBy: members[0],
    priority: 'low',
    vibe: 'blocked',
    dueDate: 'Done',
    tags: ['realtime'],
    order: 0,
    xp: 10,
    createdAt: new Date().toISOString()
  }
];
