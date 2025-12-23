import React from 'react';

export enum UserRole {
  CLIENT = 'Client',
  CONTRACTOR = 'Contractor',
  MANAGER = 'Manager',
}

export interface Contractor {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  completedProjects: number;
  location: string;
  availability: 'Available' | 'Busy';
  skills: string[];
}

export interface ProjectPhase {
  phaseName: string;
  durationWeeks: number;
  description: string;
  riskLevel: 'Low' | 'Medium' | 'High';
  estimatedCost: number;
}

export interface ProjectRoadmap {
  projectName: string;
  totalDurationWeeks: number;
  totalEstimatedCost: number;
  phases: ProjectPhase[];
  riskAnalysis: string;
}

export interface AIContractorMatch {
  contractorId: string;
  matchScore: number;
  reasoning: string;
}

export interface DashboardStat {
  label: string;
  value: string | number;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
  icon?: React.ComponentType<any>;
}

export interface Task {
  id: string;
  title: string;
  assignee: string;
  status: 'ToDo' | 'InProgress' | 'Review' | 'Done';
  priority: 'Low' | 'Medium' | 'High';
  dueDate: string;
}

export interface ChatMessage {
  id: string;
  sender: string;
  role: UserRole;
  content: string;
  timestamp: string;
}

export interface ProjectDocument {
  id: string;
  name: string;
  type: string;
  size: string;
  uploadedBy: string;
  date: string;
}
