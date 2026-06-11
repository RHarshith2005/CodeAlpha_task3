// ─── Primitives ───────────────────────────────────────────

export type Priority = 'urgent' | 'high' | 'medium' | 'low';
export type Vibe = 'on-fire' | 'vibing' | 'chill' | 'blocked';
export type MemberRole = 'owner' | 'editor' | 'viewer';

// ─── User ─────────────────────────────────────────────────

export interface User {
  _id: string;
  name: string;
  email: string;
  avatar: string;
  xp: number;
  completedToday?: number;
  createdAt?: string;
}

// ─── Project ──────────────────────────────────────────────

export interface ProjectMember {
  user: User;
  role: MemberRole;
}

export interface Column {
  id: string;
  title: string;
  order: number;
}

export interface Project {
  _id: string;
  name: string;
  description: string;
  owner: string | User;
  members: ProjectMember[];
  columns: Column[];
  color: string;
  taskCount?: number;
  progress?: number;
  createdAt: string;
}

// ─── Task ─────────────────────────────────────────────────

export interface Task {
  _id: string;
  title: string;
  description: string;
  project: string;
  columnId: string;
  assignee?: User | null;
  createdBy?: User | null;
  priority: Priority;
  vibe: Vibe;
  dueDate?: string | null;
  tags: string[];
  order: number;
  xp: number;
  commentsCount?: number;
  completedAt?: string | null;
  createdAt?: string;
}

// ─── Comment ──────────────────────────────────────────────

export interface Comment {
  _id: string;
  task: string;
  author: User;
  content: string;
  mentions: User[];
  createdAt: string;
}

// ─── Notification ─────────────────────────────────────────

export interface Notification {
  _id: string;
  user: string;
  type: string;
  text: string;
  read: boolean;
  entityId?: string;
  createdAt: string;
}

// ─── Voice ────────────────────────────────────────────────

export interface ParsedVoiceTask {
  title: string;
  assignee: string | null;
  dueDate: string | null;
  priority: Priority;
  description: string | null;
}

// ─── Auth ─────────────────────────────────────────────────

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

// ─── XP Levels ────────────────────────────────────────────

export const XP_LEVELS = [
  { threshold: 0, title: 'Newcomer' },
  { threshold: 100, title: 'Focused Builder' },
  { threshold: 250, title: 'Flow Master' },
  { threshold: 500, title: 'Team Legend' },
  { threshold: 1000, title: 'MVP' },
] as const;

export type Member = User;

export function getUserLevel(xp: number) {
  let level: typeof XP_LEVELS[number] = XP_LEVELS[0];
  let nextLevel: typeof XP_LEVELS[number] = XP_LEVELS[1];
  for (let i = XP_LEVELS.length - 1; i >= 0; i--) {
    if (xp >= XP_LEVELS[i].threshold) {
      level = XP_LEVELS[i];
      nextLevel = XP_LEVELS[i + 1] ?? XP_LEVELS[i];
      break;
    }
  }
  const progress = nextLevel.threshold > level.threshold
    ? ((xp - level.threshold) / (nextLevel.threshold - level.threshold)) * 100
    : 100;
  return { level: level.title, nextLevel: nextLevel.title, progress, currentXp: xp, nextThreshold: nextLevel.threshold };
}
