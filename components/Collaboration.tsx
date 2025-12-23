import React, { useState } from 'react';
import { UserRole, ChatMessage, ProjectDocument } from '../types';
import { MOCK_MESSAGES, MOCK_DOCUMENTS } from '../constants';
import { 
  Send, 
  FileText, 
  Download, 
  Upload, 
  Image as ImageIcon,
  MoreHorizontal,
  Search,
  File
} from 'lucide-react';

interface CollaborationProps {
  role: UserRole;
}

const Collaboration: React.FC<CollaborationProps> = ({ role }) => {
  const [activeTab, setActiveTab] = useState<'chat' | 'docs'>('chat');
  const [messages, setMessages] = useState<ChatMessage[]>(MOCK_MESSAGES);
  const [newMessage, setNewMessage] = useState('');

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;
    const msg: ChatMessage = {
      id: Date.now().toString(),
      sender: `${role} User`,
      role: role,
      content: newMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages([...messages, msg]);
    setNewMessage('');
  };

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col">
       <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Collaboration Hub</h1>
            <p className="text-slate-500">Communicate with your team and manage files.</p>
          </div>
          <div className="bg-slate-200 p-1 rounded-lg flex">
             <button 
               onClick={() => setActiveTab('chat')}
               className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                 activeTab === 'chat' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
               }`}
             >
               Team Chat
             </button>
             <button 
               onClick={() => setActiveTab('docs')}
               className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                 activeTab === 'docs' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
               }`}
             >
               Documents
             </button>
          </div>
       </div>

       <div className="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          {activeTab === 'chat' ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                 <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                       {[1,2,3].map(i => (
                         <div key={i} className="w-8 h-8 rounded-full bg-slate-300 border-2 border-white" />
                       ))}
                    </div>
                    <span className="text-sm font-medium text-slate-600">project-general</span>
                 </div>
                 <button className="text-slate-400 hover:text-slate-600"><MoreHorizontal /></button>
              </div>
              
              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
                 {messages.map((msg) => {
                   const isMe = msg.role === role;
                   return (
                     <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                        <div className={`flex flex-col max-w-[70%] ${isMe ? 'items-end' : 'items-start'}`}>
                           <div className="flex items-baseline gap-2 mb-1">
                              <span className="text-xs font-semibold text-slate-600">{msg.sender}</span>
                              <span className="text-[10px] text-slate-400">{msg.timestamp}</span>
                           </div>
                           <div className={`px-4 py-3 rounded-2xl text-sm ${
                             isMe 
                               ? 'bg-blue-600 text-white rounded-br-none' 
                               : 'bg-white border border-slate-200 text-slate-800 rounded-bl-none shadow-sm'
                           }`}>
                              {msg.content}
                           </div>
                        </div>
                     </div>
                   );
                 })}
              </div>

              {/* Input Area */}
              <div className="p-4 bg-white border-t border-slate-100">
                 <div className="flex gap-2">
                    <button className="p-3 text-slate-400 hover:bg-slate-100 rounded-lg transition">
                       <ImageIcon size={20} />
                    </button>
                    <input 
                      type="text" 
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                      placeholder="Type a message..."
                      className="flex-1 bg-slate-100 border-none rounded-lg px-4 focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                    <button 
                      onClick={handleSendMessage}
                      className="p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow-sm"
                    >
                       <Send size={20} />
                    </button>
                 </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col">
               {/* Docs Toolbar */}
               <div className="p-4 border-b border-slate-100 flex justify-between items-center">
                  <div className="relative w-64">
                     <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                     <input 
                       type="text" 
                       placeholder="Search files..." 
                       className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                     />
                  </div>
                  {(role === UserRole.MANAGER || role === UserRole.CONTRACTOR) && (
                    <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition">
                       <Upload size={16} />
                       <span>Upload File</span>
                    </button>
                  )}
               </div>

               {/* File List */}
               <div className="flex-1 overflow-y-auto p-2">
                  <table className="w-full text-left border-collapse">
                     <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider sticky top-0">
                        <tr>
                           <th className="px-6 py-3 font-medium">Name</th>
                           <th className="px-6 py-3 font-medium">Type</th>
                           <th className="px-6 py-3 font-medium">Size</th>
                           <th className="px-6 py-3 font-medium">Uploaded By</th>
                           <th className="px-6 py-3 font-medium">Date</th>
                           <th className="px-6 py-3 font-medium text-right">Action</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-slate-100">
                        {MOCK_DOCUMENTS.map((doc) => (
                           <tr key={doc.id} className="hover:bg-slate-50 group transition-colors">
                              <td className="px-6 py-4">
                                 <div className="flex items-center gap-3">
                                    <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                                       <FileText size={18} />
                                    </div>
                                    <span className="font-medium text-slate-700">{doc.name}</span>
                                 </div>
                              </td>
                              <td className="px-6 py-4 text-sm text-slate-500">{doc.type}</td>
                              <td className="px-6 py-4 text-sm text-slate-500">{doc.size}</td>
                              <td className="px-6 py-4 text-sm text-slate-500">
                                 <span className="bg-slate-100 px-2 py-1 rounded text-xs font-medium">
                                    {doc.uploadedBy}
                                 </span>
                              </td>
                              <td className="px-6 py-4 text-sm text-slate-500">{doc.date}</td>
                              <td className="px-6 py-4 text-right">
                                 <button className="text-slate-400 hover:text-blue-600 p-2 rounded-full hover:bg-blue-50 transition">
                                    <Download size={18} />
                                 </button>
                              </td>
                           </tr>
                        ))}
                     </tbody>
                  </table>
               </div>
            </div>
          )}
       </div>
    </div>
  );
};

export default Collaboration;
