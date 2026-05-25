export type View = 'login' | 'dashboard' | 'media' | 'chat' | 'usage' | 'logs' | 'settings' | 'admin' | 'search' | 'agent-egg' | 'chat-session';

export interface User {
  email: string;
  name: string;
  role: 'ADMIN' | 'USER';
  status: 'Active' | 'Inactive';
  lastLogin: string;
  avatar?: string;
  title?: string;
  department?: string;
  level?: 'EMPLOYEE' | 'GM' | 'MD';
}

export interface Agent {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  author: string;
  llm?: string;
  bulletPoints?: string[];
}

export interface UsageLog {
  id: string;
  type: string;
  module: string;
  utilization: string;
  consumption: string;
  timestamp: string;
}

export interface MediaAsset {
  id: string;
  title: string;
  type: 'WORKFLOW' | 'REPORT' | 'GUIDE';
  date: string;
  imageUrl?: string;
}

export interface HistoryItem {
  id: string;
  title: string;
  agentId: string;
  branchId?: string;
  timestamp: string;
  messages: { id: string; role: 'user' | 'assistant' | string; content: string }[];
}
