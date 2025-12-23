import { Contractor, Task, ChatMessage, ProjectDocument, UserRole } from './types';

export const MOCK_CONTRACTORS: Contractor[] = [
  {
    id: 'c1',
    name: "BuildRight Construction",
    specialty: "Residential",
    rating: 4.8,
    completedProjects: 124,
    location: "Mumbai, MH",
    availability: "Available",
    skills: ["Framing", "Concrete", "Project Management", "Sustainable Build"]
  },
  {
    id: 'c2',
    name: "Urban 3D Modelers",
    specialty: "Architectural Visualization",
    rating: 4.9,
    completedProjects: 85,
    location: "Remote",
    availability: "Busy",
    skills: ["Blender", "Revit", "3D Rendering", "VR Walkthroughs"]
  },
  {
    id: 'c3',
    name: "Structure Safe Engineering",
    specialty: "Structural Engineering",
    rating: 4.6,
    completedProjects: 200,
    location: "Bangalore, KA",
    availability: "Available",
    skills: ["Structural Analysis", "Safety Inspection", "Blueprints"]
  },
  {
    id: 'c4',
    name: "Modern Interiors",
    specialty: "Interior Design",
    rating: 4.7,
    completedProjects: 56,
    location: "New Delhi, DL",
    availability: "Available",
    skills: ["Space Planning", "Material Selection", "3D Modeling"]
  },
  {
    id: 'c5',
    name: "EcoScape Landscapes",
    specialty: "Landscaping",
    rating: 4.5,
    completedProjects: 90,
    location: "Pune, MH",
    availability: "Available",
    skills: ["Hardscaping", "Irrigation", "Garden Design"]
  }
];

export const INITIAL_PROJECT_PROMPT = "A modern 2-story family home with a solar roof and a large backyard pool.";

export const MOCK_TASKS: Task[] = [
  {
    id: 't1',
    title: 'Finalize Structural Blueprints',
    assignee: 'Structure Safe Engineering',
    status: 'Done',
    priority: 'High',
    dueDate: '2023-10-15'
  },
  {
    id: 't2',
    title: 'Pour Concrete Foundation',
    assignee: 'BuildRight Construction',
    status: 'InProgress',
    priority: 'High',
    dueDate: '2023-10-25'
  },
  {
    id: 't3',
    title: '3D Walkthrough Rendering',
    assignee: 'Urban 3D Modelers',
    status: 'Review',
    priority: 'Medium',
    dueDate: '2023-10-28'
  },
  {
    id: 't4',
    title: 'Select Kitchen Materials',
    assignee: 'Modern Interiors',
    status: 'ToDo',
    priority: 'Low',
    dueDate: '2023-11-05'
  }
];

export const MOCK_MESSAGES: ChatMessage[] = [
  {
    id: 'm1',
    sender: 'Sarah Jenkins',
    role: UserRole.MANAGER,
    content: 'Has the foundation inspection passed yet?',
    timestamp: '10:30 AM'
  },
  {
    id: 'm2',
    sender: 'Mike Builder',
    role: UserRole.CONTRACTOR,
    content: 'Yes, inspector just left. We are good to pour tomorrow.',
    timestamp: '10:35 AM'
  },
  {
    id: 'm3',
    sender: 'John Client',
    role: UserRole.CLIENT,
    content: 'Great news! Please upload the report when you can.',
    timestamp: '10:45 AM'
  }
];

export const MOCK_DOCUMENTS: ProjectDocument[] = [
  {
    id: 'd1',
    name: 'Architectural_Plans_v2.pdf',
    type: 'PDF',
    size: '4.5 MB',
    uploadedBy: 'Manager',
    date: 'Oct 10, 2023'
  },
  {
    id: 'd2',
    name: 'Site_Survey_Data.dwg',
    type: 'DWG',
    size: '12.8 MB',
    uploadedBy: 'Contractor',
    date: 'Oct 12, 2023'
  },
  {
    id: 'd3',
    name: 'Permit_Approval_Letter.docx',
    type: 'DOCX',
    size: '150 KB',
    uploadedBy: 'Manager',
    date: 'Oct 14, 2023'
  }
];