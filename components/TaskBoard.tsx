import React, { useState } from 'react';
import { UserRole, Task } from '../types';
import { MOCK_TASKS } from '../constants';
import { 
  Plus, 
  MoreVertical, 
  Clock, 
  AlertCircle,
  CheckCircle2,
  Circle
} from 'lucide-react';

interface TaskBoardProps {
  role: UserRole;
}

const TaskBoard: React.FC<TaskBoardProps> = ({ role }) => {
  const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS);

  const canEdit = role === UserRole.MANAGER || role === UserRole.CONTRACTOR;
  const canCreate = role === UserRole.MANAGER;

  const columns: { id: Task['status']; label: string; color: string }[] = [
    { id: 'ToDo', label: 'To Do', color: 'border-slate-300' },
    { id: 'InProgress', label: 'In Progress', color: 'border-blue-400' },
    { id: 'Review', label: 'In Review', color: 'border-amber-400' },
    { id: 'Done', label: 'Completed', color: 'border-green-400' },
  ];

  const moveTask = (taskId: string, newStatus: Task['status']) => {
    if (!canEdit) return;
    setTasks(tasks.map(t => t.id === taskId ? { ...t, status: newStatus } : t));
  };

  return (
    <div className="h-full flex flex-col space-y-4">
      <div className="flex justify-between items-center">
        <div>
           <h1 className="text-2xl font-bold text-slate-900">Project Tasks</h1>
           <p className="text-slate-500">Manage deliverables and track progress.</p>
        </div>
        {canCreate && (
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow-sm">
             <Plus size={18} />
             <span>Add Task</span>
          </button>
        )}
      </div>

      <div className="flex-1 overflow-x-auto pb-4">
        <div className="flex gap-6 min-w-[1000px] h-full">
          {columns.map(col => (
            <div key={col.id} className="flex-1 flex flex-col bg-slate-100 rounded-xl p-4 h-full">
               <div className={`flex items-center justify-between mb-4 pl-3 border-l-4 ${col.color}`}>
                  <h3 className="font-semibold text-slate-700">{col.label}</h3>
                  <span className="bg-white text-slate-500 text-xs px-2 py-1 rounded-full font-medium shadow-sm">
                    {tasks.filter(t => t.status === col.id).length}
                  </span>
               </div>
               
               <div className="flex-1 space-y-3 overflow-y-auto pr-2 custom-scrollbar">
                 {tasks.filter(t => t.status === col.id).map(task => (
                   <div key={task.id} className="bg-white p-4 rounded-lg shadow-sm border border-slate-200 hover:shadow-md transition-shadow group relative">
                      <div className="flex justify-between items-start mb-2">
                         <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                           task.priority === 'High' ? 'bg-red-50 text-red-600' :
                           task.priority === 'Medium' ? 'bg-amber-50 text-amber-600' :
                           'bg-blue-50 text-blue-600'
                         }`}>
                           {task.priority}
                         </span>
                         {canEdit && (
                           <button className="text-slate-300 hover:text-slate-600">
                             <MoreVertical size={16} />
                           </button>
                         )}
                      </div>
                      
                      <h4 className="font-semibold text-slate-800 mb-2">{task.title}</h4>
                      
                      <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
                         <div className="w-5 h-5 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-600">
                            {task.assignee.charAt(0)}
                         </div>
                         <span className="truncate max-w-[120px]">{task.assignee}</span>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-slate-50">
                         <div className="flex items-center gap-1 text-xs text-slate-400">
                            <Clock size={14} />
                            <span>{task.dueDate}</span>
                         </div>
                         
                         {/* Quick Move Buttons for Demo */}
                         {canEdit && (
                           <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                              {col.id !== 'ToDo' && (
                                <button onClick={() => moveTask(task.id, 'ToDo')} title="Move to ToDo" className="p-1 hover:bg-slate-100 rounded">
                                  <Circle size={14} />
                                </button>
                              )}
                              {col.id !== 'InProgress' && (
                                <button onClick={() => moveTask(task.id, 'InProgress')} title="Move to In Progress" className="p-1 hover:bg-slate-100 rounded">
                                  <AlertCircle size={14} className="text-blue-500" />
                                </button>
                              )}
                              {col.id !== 'Done' && (
                                <button onClick={() => moveTask(task.id, 'Done')} title="Move to Done" className="p-1 hover:bg-slate-100 rounded">
                                  <CheckCircle2 size={14} className="text-green-500" />
                                </button>
                              )}
                           </div>
                         )}
                      </div>
                   </div>
                 ))}
                 
                 {tasks.filter(t => t.status === col.id).length === 0 && (
                   <div className="text-center py-8 text-slate-400 text-sm border-2 border-dashed border-slate-200 rounded-lg">
                      No tasks
                   </div>
                 )}
               </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TaskBoard;
