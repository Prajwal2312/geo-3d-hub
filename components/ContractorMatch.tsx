import React, { useState, useEffect } from 'react';
import { MOCK_CONTRACTORS } from '../constants';
import { smartMatchContractors } from '../services/geminiService';
import { AIContractorMatch, Contractor } from '../types';
import { 
  Search, 
  MapPin, 
  Star, 
  Award, 
  Check, 
  Zap,
  Filter,
  Sparkles
} from 'lucide-react';

const ContractorMatch: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("Residential construction with modern sustainable materials");
  const [matches, setMatches] = useState<AIContractorMatch[]>([]);
  const [isMatching, setIsMatching] = useState(false);

  useEffect(() => {
    // Initial match on mount
    handleMatch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleMatch = async () => {
    setIsMatching(true);
    const results = await smartMatchContractors(searchTerm, MOCK_CONTRACTORS);
    setMatches(results.sort((a, b) => b.matchScore - a.matchScore));
    setIsMatching(false);
  };

  const getContractorDetails = (id: string): Contractor | undefined => {
    return MOCK_CONTRACTORS.find(c => c.id === id);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-end md:items-center gap-4">
         <div>
            <h1 className="text-2xl font-bold text-slate-900">Contractor Marketplace</h1>
            <p className="text-slate-500">AI-powered discovery to find the perfect team.</p>
         </div>
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4">
         <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-slate-800"
              placeholder="Describe your project needs (e.g., 'Commercial HVAC installation')"
            />
         </div>
         <button 
           onClick={handleMatch}
           disabled={isMatching}
           className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition flex items-center justify-center gap-2 whitespace-nowrap disabled:opacity-70"
         >
           {isMatching ? <Zap className="animate-pulse" size={18} /> : <Zap size={18} />}
           {isMatching ? "Analyzing..." : "Smart Match"}
         </button>
         <button className="px-4 py-3 border border-slate-200 text-slate-600 font-medium rounded-lg hover:bg-slate-50 flex items-center gap-2">
            <Filter size={18} />
            <span>Filters</span>
         </button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {matches.length > 0 ? (
          matches.map((match, idx) => {
            const contractor = getContractorDetails(match.contractorId);
            if (!contractor) return null;

            return (
              <div key={contractor.id} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-md transition-all">
                <div className="p-6 flex flex-col md:flex-row gap-6">
                   {/* Left: Avatar/Score */}
                   <div className="flex flex-col items-center justify-center min-w-[120px] gap-2 border-r border-slate-100 pr-6 md:pr-0 md:border-r-0">
                      <div className={`w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold ${
                         match.matchScore > 85 ? 'bg-green-100 text-green-700' : 
                         match.matchScore > 60 ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-600'
                      }`}>
                         {match.matchScore}%
                      </div>
                      <span className="text-xs font-semibold uppercase text-slate-400 tracking-wider">Match Score</span>
                   </div>

                   {/* Middle: Details */}
                   <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                         <div>
                            <h3 className="text-xl font-bold text-slate-900">{contractor.name}</h3>
                            <p className="text-slate-500 font-medium">{contractor.specialty}</p>
                         </div>
                         <div className="flex items-center gap-1 text-amber-500 font-bold bg-amber-50 px-2 py-1 rounded-md">
                            <Star size={14} fill="currentColor" />
                            <span>{contractor.rating}</span>
                         </div>
                      </div>

                      <div className="flex flex-wrap gap-4 text-sm text-slate-500 mb-4">
                         <div className="flex items-center gap-1">
                            <MapPin size={16} /> {contractor.location}
                         </div>
                         <div className="flex items-center gap-1">
                            <Award size={16} /> {contractor.completedProjects} Projects
                         </div>
                         <div className={`px-2 py-0.5 rounded-full text-xs font-medium border ${
                           contractor.availability === 'Available' 
                             ? 'bg-green-50 text-green-700 border-green-200' 
                             : 'bg-red-50 text-red-700 border-red-200'
                         }`}>
                            {contractor.availability}
                         </div>
                      </div>

                      <div className="bg-blue-50/50 p-3 rounded-lg border border-blue-100 mb-4">
                         <p className="text-sm text-blue-800">
                           <span className="font-semibold mr-1"><Sparkles size={14} className="inline mr-1" /> AI Reasoning:</span>
                           {match.reasoning}
                         </p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {contractor.skills.map(skill => (
                           <span key={skill} className="text-xs px-2 py-1 bg-slate-100 text-slate-600 rounded-md font-medium">
                              {skill}
                           </span>
                        ))}
                      </div>
                   </div>

                   {/* Right: Actions */}
                   <div className="flex flex-col justify-center gap-3 border-l border-slate-100 pl-6 md:pl-6">
                      <button className="px-6 py-2 bg-slate-900 text-white font-medium rounded-lg hover:bg-slate-800 transition shadow-sm w-full md:w-auto">
                         View Profile
                      </button>
                      <button className="px-6 py-2 bg-white border border-slate-200 text-slate-700 font-medium rounded-lg hover:bg-slate-50 transition w-full md:w-auto">
                         Contact
                      </button>
                   </div>
                </div>
              </div>
            );
          })
        ) : (
           <div className="text-center py-20 text-slate-400">
              <Search size={48} className="mx-auto mb-4 opacity-20" />
              <p>No contractors found. Try adjusting your description.</p>
           </div>
        )}
      </div>
    </div>
  );
};

export default ContractorMatch;