
import React, { useState, useEffect } from 'react';
import { UserRole } from '../types';
import { 
  Box, 
  Layers, 
  Maximize2, 
  Eye, 
  Settings, 
  Ruler, 
  Share2, 
  Info,
  MousePointer2,
  Move3d,
  RotateCw,
  X,
  Focus,
  EyeOff,
  ChevronDown,
  Building2,
  Home,
  Warehouse,
  ArrowRightLeft,
  ArrowUp,
  Sparkles,
  Zap,
  Globe,
  IndianRupee,
  TrendingUp
} from 'lucide-react';

interface ModelViewerProps {
  role: UserRole;
}

type MaterialType = 'concrete' | 'steel' | 'brick' | 'glass' | 'wood' | 'mep' | 'grass' | 'default';

interface BIMElement {
  id: string;
  name: string;
  category: 'site' | 'arch' | 'struct' | 'mep';
  type: string;
  material: string;
  materialType: MaterialType;
  dimensions: { w: number, d: number, h: number };
  position: { x: number, y: number, z: number };
  properties: {
    volume: string;
    cost: string;
    status: string;
  };
  opacity?: number;
}

interface ProjectModel {
  id: string;
  name: string;
  icon: React.ElementType;
  description: string;
  elements: BIMElement[];
}

const getMaterialStyles = (type: MaterialType, isSelected: boolean) => {
  if (isSelected) return { background: '#fbbf24', border: '1px solid #d97706' };
  switch (type) {
    case 'brick':
      return { backgroundColor: '#b91c1c', backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 19px, rgba(255,255,255,0.2) 19px, rgba(255,255,255,0.2) 20px), repeating-linear-gradient(90deg, transparent, transparent 39px, rgba(255,255,255,0.2) 39px, rgba(255,255,255,0.2) 40px)', backgroundSize: '40px 20px', border: '1px solid #7f1d1d' };
    case 'wood':
      return { backgroundColor: '#78350f', backgroundImage: 'repeating-linear-gradient(90deg, #78350f 0px, #78350f 2px, #92400e 2px, #92400e 40px)', border: '1px solid #451a03' };
    case 'glass':
      return { backgroundColor: 'rgba(186, 230, 253, 0.4)', backgroundImage: 'linear-gradient(135deg, transparent 45%, rgba(255,255,255,0.4) 48%, rgba(255,255,255,0.4) 52%, transparent 55%)', backgroundSize: '60px 60px', border: '1px solid rgba(255,255,255,0.3)', backdropFilter: 'blur(1px)' };
    case 'concrete':
      return { backgroundColor: '#64748b', backgroundImage: 'radial-gradient(circle, #475569 1px, transparent 1px)', backgroundSize: '10px 10px', border: '1px solid #334155' };
    case 'steel':
      return { background: 'linear-gradient(to right, #334155, #64748b, #334155)', border: '1px solid #1e293b' };
    case 'grass':
      return { backgroundColor: '#15803d', backgroundImage: 'radial-gradient(#166534 10%, transparent 10%)', backgroundSize: '4px 4px', border: '1px solid #064e3b' };
    case 'mep':
      return { backgroundColor: '#10b981', border: '1px solid #065f46', backgroundImage: 'linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '20px 100%' };
    default:
      return { backgroundColor: '#cbd5e1', border: '1px solid #94a3b8' };
  }
};

const PROJECT_MODELS: ProjectModel[] = [
  {
    id: 'urban-villa',
    name: 'Urban Villa A',
    icon: Home,
    description: 'Modern 2-story residence with glass facade.',
    elements: [
      { id: 'v-site', name: 'Villa Plot', category: 'site', type: 'Topography', material: 'Lawn', materialType: 'grass', dimensions: { w: 500, d: 500, h: 5 }, position: { x: -50, y: -50, z: -5 }, properties: { volume: 'N/A', cost: '2,00,000', status: 'Ready' } },
      { id: 'v-slab', name: 'Main Slab', category: 'site', type: 'Slab', material: 'Concrete', materialType: 'concrete', dimensions: { w: 400, d: 300, h: 10 }, position: { x: 0, y: 0, z: 0 }, properties: { volume: '120 m³', cost: '5,50,000', status: 'Done' } },
      { id: 'v-col1', name: 'Column 1', category: 'struct', type: 'Column', material: 'Steel', materialType: 'steel', dimensions: { w: 20, d: 20, h: 200 }, position: { x: 10, y: 10, z: 10 }, properties: { volume: '0.8 m³', cost: '45,000', status: 'Installed' } },
      { id: 'v-col2', name: 'Column 2', category: 'struct', type: 'Column', material: 'Steel', materialType: 'steel', dimensions: { w: 20, d: 20, h: 200 }, position: { x: 370, y: 10, z: 10 }, properties: { volume: '0.8 m³', cost: '45,000', status: 'Installed' } },
      { id: 'v-wall', name: 'Feature Wall', category: 'arch', type: 'Wall', material: 'Brick', materialType: 'brick', dimensions: { w: 10, d: 250, h: 180 }, position: { x: 10, y: 25, z: 10 }, properties: { volume: '4.5 m³', cost: '1,20,000', status: 'Active' } },
      { id: 'v-glass', name: 'Glass Front', category: 'arch', type: 'Facade', material: 'Glass', materialType: 'glass', dimensions: { w: 350, d: 5, h: 180 }, position: { x: 25, y: 285, z: 10 }, properties: { volume: 'N/A', cost: '6,75,000', status: 'Pending' }, opacity: 0.6 }
    ]
  },
  {
    id: 'industrial-loft',
    name: 'Industrial Loft B',
    icon: Warehouse,
    description: 'High-ceiling studio with exposed steel structure.',
    elements: [
      { id: 'l-site', name: 'Warehouse Base', category: 'site', type: 'Foundation', material: 'Concrete', materialType: 'concrete', dimensions: { w: 600, d: 400, h: 20 }, position: { x: -50, y: -50, z: -20 }, properties: { volume: '480 m³', cost: '15,00,000', status: 'Complete' } },
      { id: 'l-frame-1', name: 'Steel Gantry 1', category: 'struct', type: 'Gantry', material: 'Steel', materialType: 'steel', dimensions: { w: 20, d: 300, h: 300 }, position: { x: 50, y: 0, z: 0 }, properties: { volume: '18 m³', cost: '3,20,000', status: 'Ready' } },
      { id: 'l-frame-2', name: 'Steel Gantry 2', category: 'struct', type: 'Gantry', material: 'Steel', materialType: 'steel', dimensions: { w: 20, d: 300, h: 300 }, position: { x: 450, y: 0, z: 0 }, properties: { volume: '18 m³', cost: '3,20,000', status: 'Ready' } },
      { id: 'l-wall-1', name: 'Exposed Brick', category: 'arch', type: 'Wall', material: 'Brick', materialType: 'brick', dimensions: { w: 400, d: 20, h: 280 }, position: { x: 60, y: -10, z: 0 }, properties: { volume: '22 m³', cost: '4,50,000', status: 'Building' } },
      { id: 'l-duct', name: 'Exposed MEP', category: 'mep', type: 'Ducting', material: 'Aluminum', materialType: 'mep', dimensions: { w: 400, d: 40, h: 40 }, position: { x: 60, y: 150, z: 240 }, properties: { volume: 'N/A', cost: '2,10,000', status: 'Planned' } }
    ]
  }
];

interface CssBlockProps {
  data: BIMElement;
  isSelected: boolean;
  isHovered: boolean;
  isMeasuring: boolean;
  onSelect: (element: BIMElement) => void;
  onHover: (id: string | null) => void;
  isVisible: boolean;
  rotation: number;
}

const CssBlock: React.FC<CssBlockProps> = ({ data, isSelected, isHovered, isMeasuring, onSelect, onHover, isVisible, rotation }) => {
    if (!isVisible) return null;
    const { dimensions, position, materialType, properties, opacity = 1 } = data;
    const { w, d, h } = dimensions;
    const { x, y, z } = position;
    
    const highlightBorder = (isMeasuring && isHovered) ? '4px solid #3b82f6' : 'none';
    const faceStyle = getMaterialStyles(materialType, isSelected);

    return (
      <div 
          onClick={(e) => { e.stopPropagation(); onSelect(data); }}
          onMouseEnter={() => onHover(data.id)}
          onMouseLeave={() => onHover(null)}
          className={`absolute transition-all duration-700 ease-in-out cursor-pointer`}
          style={{ 
            width: w, 
            height: d, 
            transformStyle: 'preserve-3d', 
            transform: `translate3d(${x}px, ${y}px, ${z}px)`, 
            opacity,
            boxShadow: (isMeasuring && isHovered) ? '0 0 40px rgba(59, 130, 246, 0.9)' : 'none'
          }}
      >
          <div className="absolute inset-0 transition-all overflow-visible" style={{ ...faceStyle, transform: `translateZ(${h}px)`, filter: 'brightness(1.1)', border: highlightBorder }}>
             {isMeasuring && isHovered && (
                <div 
                  className="absolute inset-0 z-[100] flex flex-col items-center justify-center pointer-events-none"
                  style={{ 
                    transformStyle: 'preserve-3d',
                    transform: `translateZ(100px) rotateZ(${-rotation}deg) rotateX(-60deg) scale(1.3)` 
                  }}
                >
                   <div className="bg-slate-900 border-[3px] border-blue-400 rounded-2xl p-5 shadow-[0_20px_60px_rgba(0,0,0,0.8),0_0_40px_rgba(59,130,246,0.6)] flex flex-col gap-4 min-w-[220px] animate-fade-in backdrop-blur-3xl">
                      <div className="flex items-center gap-3 border-b-2 border-blue-500/40 pb-3">
                         <div className="bg-blue-600 p-2 rounded-xl border border-blue-400">
                            <Ruler size={24} className="text-white" />
                         </div>
                         <div className="flex flex-col">
                            <span className="text-[12px] font-black text-blue-400 uppercase tracking-[0.2em]">BIM Dimension HUD</span>
                            <span className="text-[10px] font-bold text-slate-400">LIVE DATA PROBE</span>
                         </div>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex justify-between items-center gap-6 bg-slate-800 p-2.5 rounded-xl border border-white/5">
                           <span className="text-[11px] text-slate-400 uppercase font-bold tracking-tight">Width (X)</span>
                           <span className="text-xl font-mono font-black text-white">{w}<span className="text-xs ml-1 text-slate-500">cm</span></span>
                        </div>
                        <div className="flex justify-between items-center gap-6 bg-slate-800 p-2.5 rounded-xl border border-white/5">
                           <span className="text-[11px] text-slate-400 uppercase font-bold tracking-tight">Depth (Y)</span>
                           <span className="text-xl font-mono font-black text-white">{d}<span className="text-xs ml-1 text-slate-500">cm</span></span>
                        </div>
                        <div className="flex justify-between items-center gap-6 bg-blue-600/30 p-2.5 rounded-xl border border-blue-400/50">
                           <span className="text-[11px] text-blue-200 uppercase font-bold tracking-tight">Height (Z)</span>
                           <span className="text-xl font-mono font-black text-blue-400 drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]">{h}<span className="text-xs ml-1 text-blue-500">cm</span></span>
                        </div>
                        {/* Cost included in HUD if in measuring mode */}
                        <div className="flex justify-between items-center gap-6 bg-emerald-600/20 p-2.5 rounded-xl border border-emerald-400/40">
                           <span className="text-[10px] text-emerald-400 uppercase font-bold tracking-tight">Value</span>
                           <span className="text-lg font-mono font-black text-emerald-400 flex items-center gap-1">₹ {properties.cost}</span>
                        </div>
                      </div>
                   </div>
                   <div className="w-1.5 h-16 bg-gradient-to-t from-blue-500 via-blue-400 to-transparent absolute top-full left-1/2 -translate-x-1/2 shadow-lg"></div>
                </div>
             )}
          </div>
          
          <div className="absolute bottom-0 left-0 w-full" style={{ ...faceStyle, height: h, transformOrigin: 'bottom', transform: `rotateX(-90deg)`, filter: 'brightness(0.9)', border: highlightBorder }} />
          <div className="absolute top-0 right-0 h-full" style={{ ...faceStyle, width: h, transformOrigin: 'right', transform: `rotateY(90deg)`, filter: 'brightness(0.7)', border: highlightBorder }} />
          <div className="absolute top-0 left-0 h-full" style={{ ...faceStyle, width: h, transformOrigin: 'left', transform: `rotateY(-90deg)`, filter: 'brightness(0.7)', border: highlightBorder }} />
          <div className="absolute top-0 left-0 w-full" style={{ ...faceStyle, height: h, transformOrigin: 'top', transform: `rotateX(90deg)`, filter: 'brightness(0.85)', border: highlightBorder }} />
      </div>
    );
};

const ModelViewer: React.FC<ModelViewerProps> = ({ role }) => {
  const [currentProject, setCurrentProject] = useState<ProjectModel>(PROJECT_MODELS[0]);
  const [activeLayer, setActiveLayer] = useState<string>('all');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [rotation, setRotation] = useState(45);
  const [autoRotate, setAutoRotate] = useState(false);
  const [selectedElement, setSelectedElement] = useState<BIMElement | null>(null);
  const [hoveredElementId, setHoveredElementId] = useState<string | null>(null);
  const [isolatedElementId, setIsolatedElementId] = useState<string | null>(null);
  const [isMeasuringActive, setIsMeasuringActive] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  useEffect(() => {
    let interval: any;
    if (autoRotate) {
      interval = setInterval(() => { setRotation(prev => (prev + 0.5) % 360); }, 50);
    }
    return () => clearInterval(interval);
  }, [autoRotate]);

  const handleProjectSwitch = (project: ProjectModel) => {
    setCurrentProject(project);
    setSelectedElement(null);
    setIsolatedElementId(null);
    setHoveredElementId(null);
    setRotation(45);
    setIsDropdownOpen(false);
  };

  const layers = [
    { id: 'arch', label: 'Architecture', color: 'bg-blue-500' },
    { id: 'struct', label: 'Structural', color: 'bg-red-600' },
    { id: 'mep', label: 'MEP (Mechanical)', color: 'bg-emerald-500' },
    { id: 'site', label: 'Site Plan', color: 'bg-slate-600' },
  ];

  const isLayerVisible = (category: string) => activeLayer === 'all' || activeLayer === category;

  const toggleIsolation = () => {
    if (isolatedElementId) {
      setIsolatedElementId(null);
    } else if (selectedElement) {
      setIsolatedElementId(selectedElement.id);
    }
  };

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col space-y-4">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
         <div className="flex items-center gap-4">
            <div className="relative">
              <button onClick={() => setIsDropdownOpen(!isDropdownOpen)} className="flex items-center gap-3 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition shadow-sm font-semibold">
                 <currentProject.icon size={18} className="text-blue-600" />
                 <span>{currentProject.name}</span>
                 <ChevronDown size={16} className={`transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              {isDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-72 bg-white border border-slate-200 rounded-xl shadow-xl z-50 p-2 overflow-hidden animate-fade-in">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-3 py-2">Whole Structures</p>
                  {PROJECT_MODELS.map(p => (
                    <button key={p.id} onClick={() => handleProjectSwitch(p)} className={`w-full flex items-start gap-3 p-3 rounded-lg text-left transition ${currentProject.id === p.id ? 'bg-blue-50 text-blue-700' : 'hover:bg-slate-50 text-slate-600'}`}>
                      <div className={`p-2 rounded-lg ${currentProject.id === p.id ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-400'}`}><p.icon size={18} /></div>
                      <div><p className="font-bold text-sm">{p.name}</p><p className="text-xs opacity-70">{p.description}</p></div>
                    </button>
                  ))}
                </div>
              )}
            </div>
         </div>
         <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition">
               <Share2 size={16} />
               <span className="hidden sm:inline">Export</span>
            </button>
         </div>
      </div>

      <div className="flex-1 flex gap-4 overflow-hidden">
         <div className="flex-1 bg-slate-900 rounded-xl relative overflow-hidden shadow-2xl border border-slate-800" onClick={() => setSelectedElement(null)}>
            <div className="absolute top-4 left-4 flex flex-col gap-2 bg-slate-800/90 backdrop-blur-sm p-2 rounded-lg border border-slate-700 shadow-lg z-30" onClick={(e) => e.stopPropagation()}>
               <button title="Select Mode" className={`p-2 rounded transition ${!isMeasuringActive ? 'bg-blue-600 text-white' : 'text-white hover:bg-slate-700'}`} onClick={() => setIsMeasuringActive(false)}><MousePointer2 size={20} /></button>
               <button title="Auto Rotate" onClick={() => setAutoRotate(!autoRotate)} className={`p-2 rounded transition ${autoRotate ? 'bg-blue-600 text-white' : 'text-white hover:bg-slate-700'}`}><Move3d size={20} /></button>
               <button title="Rotate Right" onClick={() => setRotation(r => r + 45)} className="p-2 text-white hover:bg-slate-700 rounded transition"><RotateCw size={20} /></button>
               <button title="Measurement Probe (Hover Elements)" onClick={() => setIsMeasuringActive(!isMeasuringActive)} className={`p-2 rounded transition ${isMeasuringActive ? 'bg-blue-600 text-white animate-pulse' : 'text-white hover:bg-slate-700'}`}><Ruler size={20} /></button>
            </div>
            
            {isMeasuringActive && (
              <div className="absolute top-4 left-16 z-30 bg-blue-500 text-white px-4 py-1.5 rounded-full text-[10px] font-black tracking-widest flex items-center gap-2 shadow-lg animate-fade-in uppercase">
                <Sparkles size={14} className="animate-pulse" /> Probe Active: Hover for Dimensions & Cost
              </div>
            )}

            <div className="w-full h-full flex items-center justify-center relative overflow-hidden bg-[radial-gradient(circle_at_center,_#1e293b_0%,_#0f172a_100%)]">
               <div className="relative w-[600px] h-[600px]" style={{ transformStyle: 'preserve-3d', transform: `perspective(2000px) rotateX(60deg) rotateZ(${rotation}deg) scale(0.95)`, transition: autoRotate ? 'none' : 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)' }}>
                  <div className="absolute inset-[-100%] w-[300%] h-[300%]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,0.03) 2px, transparent 2px)', backgroundSize: '50px 50px', transform: 'translateZ(-20px)', pointerEvents: 'none' }} />
                  {currentProject.elements.map((el) => {
                    const isVisible = isolatedElementId ? el.id === isolatedElementId : isLayerVisible(el.category);
                    return (
                        <CssBlock key={el.id} data={el} isVisible={isVisible} isSelected={selectedElement?.id === el.id} isHovered={hoveredElementId === el.id} isMeasuring={isMeasuringActive} onSelect={(element) => !isMeasuringActive && setSelectedElement(element)} onHover={(id) => setHoveredElementId(id)} rotation={rotation} />
                    );
                  })}
               </div>
            </div>
            <div className="absolute bottom-0 inset-x-0 bg-slate-900/80 backdrop-blur text-[10px] text-slate-400 p-2 px-4 flex justify-between border-t border-slate-700 z-30 pointer-events-none uppercase tracking-widest">
               <span>GEO 3D ENGINE V3.0</span>
               <span className="flex items-center gap-4"><span>ANGLE: {Math.round(rotation % 360)}°</span><span className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></div> STREAMING</span></span>
            </div>
         </div>

         {isSidebarOpen && (
           <div className="w-80 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col overflow-hidden animate-slide-in-right">
              <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
                 <h3 className="font-semibold text-slate-800 flex items-center gap-2"><Layers size={18} className="text-blue-600" /> Elements</h3>
                 <button onClick={() => setIsSidebarOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={16} /></button>
              </div>
              <div className="p-4 space-y-6 flex-1 overflow-y-auto custom-scrollbar">
                 {/* Detail Card for Selected Element */}
                 {selectedElement && (
                    <div className="space-y-4">
                       {/* High-Contrast Cost Indicator when isolated */}
                       {isolatedElementId === selectedElement.id && (
                          <div className="bg-emerald-900 text-white p-5 rounded-2xl shadow-xl border border-emerald-400/30 animate-pulse-slow">
                             <div className="flex items-center gap-2 mb-2">
                                <IndianRupee size={16} className="text-emerald-400" />
                                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-300">Isolated Financial Value</span>
                             </div>
                             <div className="text-3xl font-black tracking-tight">
                                ₹ {selectedElement.properties.cost}
                             </div>
                             <div className="mt-2 flex items-center gap-1 text-[10px] text-emerald-400 font-bold">
                                <TrendingUp size={12} />
                                EST. BIM ALLOCATION
                             </div>
                          </div>
                       )}

                       <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 animate-fade-in">
                          <h5 className="font-bold text-slate-800 text-sm mb-1">{selectedElement.name}</h5>
                          <p className="text-[10px] text-blue-600 font-bold uppercase mb-3">{selectedElement.type}</p>
                          <div className="space-y-2 text-[11px] mb-4">
                             <div className="flex justify-between border-b border-blue-100/50 pb-1">
                                <span className="text-slate-500">Material</span>
                                <span className="font-bold">{selectedElement.material}</span>
                             </div>
                             <div className="flex justify-between border-b border-blue-100/50 pb-1">
                                <span className="text-slate-500">Volume</span>
                                <span className="font-bold">{selectedElement.properties.volume}</span>
                             </div>
                             <div className="flex justify-between border-b border-blue-100/50 pb-1">
                                <span className="text-slate-500">Est. Cost</span>
                                <span className="font-bold text-slate-900 flex items-center gap-0.5"><IndianRupee size={10} />{selectedElement.properties.cost}</span>
                             </div>
                             <div className="flex justify-between">
                                <span className="text-slate-500">Status</span>
                                <span className="font-bold text-green-600">{selectedElement.properties.status}</span>
                             </div>
                          </div>
                          <button onClick={toggleIsolation} className={`w-full py-2.5 text-[10px] font-black uppercase tracking-widest rounded-lg transition shadow-md flex items-center justify-center gap-2 ${isolatedElementId ? 'bg-amber-600 text-white hover:bg-amber-700' : 'bg-slate-900 text-white hover:bg-black'}`}>
                            {isolatedElementId ? <Eye size={14} /> : <Focus size={14} />}
                            {isolatedElementId ? 'Exit Isolation' : 'Isolate Component'}
                          </button>
                       </div>
                    </div>
                 )}

                 <div>
                    <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Model Layers</h4>
                    <div className="space-y-1">
                        {layers.map(layer => {
                            const isActive = activeLayer === layer.id || activeLayer === 'all';
                            return (
                            <div key={layer.id} onClick={() => setActiveLayer(activeLayer === layer.id ? 'all' : layer.id)} className={`p-2.5 rounded-lg border transition-all flex items-center justify-between cursor-pointer ${ isActive ? 'bg-white border-slate-200 shadow-sm' : 'bg-slate-50/50 border-transparent' }`}>
                                <div className="flex items-center gap-3"><div className={`w-2.5 h-2.5 rounded-full ${layer.color}`} /><span className="text-xs font-semibold text-slate-700">{layer.label}</span></div>
                                {isActive ? <Eye size={14} className="text-slate-400" /> : <EyeOff size={14} className="text-slate-300" />}
                            </div>
                            );
                        })}
                    </div>
                 </div>
                 
                 {!selectedElement && (
                    <div className="bg-slate-50 p-6 rounded-xl text-[11px] space-y-4 border border-slate-100 text-center text-slate-500">
                      <Globe size={32} className="mx-auto opacity-10 mb-2" />
                      <p className="leading-relaxed">Click any BIM element to analyze technical metadata and estimated project valuation.</p>
                      <div className="pt-4 mt-2 border-t border-slate-200 grid grid-cols-2 gap-y-3 text-left">
                        <span className="text-[9px] uppercase font-bold text-slate-400">Total Valuation</span> 
                        <span className="text-right font-bold text-emerald-600">₹ 4.2 Cr</span>
                        <span className="text-[9px] uppercase font-bold text-slate-400">Inventory Status</span> 
                        <span className="text-right font-bold text-blue-600">Syncing</span>
                      </div>
                    </div>
                 )}
              </div>
           </div>
         )}
      </div>
    </div>
  );
};

export default ModelViewer;
