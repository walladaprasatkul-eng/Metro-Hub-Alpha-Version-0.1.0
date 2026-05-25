import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  X, 
  MessageSquare, 
  Sparkles, 
  Trash2, 
  Search, 
  Check, 
  Copy, 
  ExternalLink 
} from 'lucide-react';

export interface BookmarkItem {
  id: string;
  title: string;
  type: 'prompt' | 'image' | 'report' | 'all';
  timestamp: string;
  agentName: string;
  content: string;
  imageUri?: string;
}

interface BookmarkPanelProps {
  isOpen: boolean;
  onClose: () => void;
  bookmarks: BookmarkItem[];
  onRemoveBookmark: (id: string) => void;
  onUseBookmark?: (content: string) => void;
}

export const BookmarkPanel = ({ 
  isOpen, 
  onClose, 
  bookmarks, 
  onRemoveBookmark,
  onUseBookmark 
}: BookmarkPanelProps) => {
  const [activeTab, setActiveTab] = useState<'all' | 'prompts'>('all');
  const [filterText, setFilterText] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Filter bookmarks
  const filteredBookmarks = bookmarks.filter(item => {
    const matchesTab = activeTab === 'all' || (activeTab === 'prompts' && item.type === 'prompt');
    const matchesSearch = item.title.toLowerCase().includes(filterText.toLowerCase()) || 
                          item.content.toLowerCase().includes(filterText.toLowerCase()) ||
                          item.agentName.toLowerCase().includes(filterText.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  // Quota percentage e.g., 5 of 15 slots (33%) representing dynamic prompt storage count
  const percentage = Math.round((bookmarks.length / 15) * 100);

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop overlay */}
      <div 
        onClick={onClose}
        className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50 transition-opacity"
      />

      {/* Slide-over floating panel */}
      <motion.div
        initial={{ x: '100%', opacity: 0.9 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: '100%', opacity: 0.9 }}
        transition={{ type: 'spring', damping: 25, stiffness: 220 }}
        className="fixed top-0 right-0 h-full w-[450px] bg-white border-l border-gray-100 shadow-[[-15px_0_40px_rgba(0,0,0,0.12)]] z-50 flex flex-col font-sans text-brand-blue"
      >
        {/* Header container */}
        <header className="p-6 border-b border-gray-100 shrink-0 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-brand-yellow/10 flex items-center justify-center text-brand-yellow">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-black tracking-tight uppercase leading-none mb-1">Interactive Bookmarks</h3>
              <p className="text-[9px] font-black text-brand-slate uppercase tracking-widest opacity-40 leading-none">Pinned Content & Assets</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-10 h-10 rounded-2xl bg-gray-50 flex items-center justify-center text-brand-blue hover:bg-gray-150 transition-all cursor-pointer border border-gray-100"
          >
            <X className="w-5 h-5" />
          </button>
        </header>

        {/* Action Row containing Quota score and Pilled tabs */}
        <div className="px-6 py-4 border-b border-gray-50 bg-gray-50/20 shrink-0 flex items-center justify-between">
          {/* Percentage Indicator */}
          <div className="flex items-center gap-2">
            <div className="px-3 py-1.5 rounded-xl bg-gray-100 border border-gray-200/50 text-xs font-black text-[#152A55]">
              {percentage}%
            </div>
            <span className="text-[10px] font-black uppercase text-brand-slate tracking-wider opacity-60">System Quota</span>
          </div>

          {/* Pill Switch Filter (Prompts vs All) */}
          <div className="flex bg-gray-100 rounded-2xl p-1 gap-1 border border-gray-100/50">
            <button
              onClick={() => setActiveTab('prompts')}
              className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                activeTab === 'prompts' 
                  ? 'bg-white text-brand-blue shadow-xs' 
                  : 'text-brand-slate hover:text-brand-blue'
              }`}
            >
              Prompts
            </button>
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                activeTab === 'all' 
                  ? 'bg-white text-brand-blue shadow-xs' 
                  : 'text-brand-slate hover:text-brand-blue'
              }`}
            >
              All
            </button>
          </div>
        </div>

        {/* Filter Input search box */}
        <div className="p-4 border-b border-gray-50 shrink-0 relative">
          <input
            type="text"
            placeholder="Filter..."
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            className="w-full h-11 bg-gray-50 rounded-xl pl-11 pr-4 text-xs font-bold border border-gray-100 focus:outline-none focus:border-brand-yellow transition-all text-brand-blue"
          />
          <Search className="w-4 h-4 text-gray-400 absolute left-8 top-1/2 -translate-y-1/2" />
        </div>

        {/* Bookmark listings list with custom vertical pipeline path */}
        <div className="flex-1 overflow-y-auto p-6 scrollbar-custom relative">
          {filteredBookmarks.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-4">
              <p className="text-xs font-black text-brand-slate opacity-40 mb-1">No bookmarked items found</p>
              <p className="text-[9px] text-gray-400 uppercase tracking-widest leading-relaxed">Pin prompts or assistant replies to view them here</p>
            </div>
          ) : (
            <div className="relative pl-6 space-y-6">
              {/* Vertical timeline trail line */}
              <div className="absolute left-3 top-2 bottom-6 w-[2px] bg-gradient-to-b from-brand-yellow/30 via-brand-blue/10 to-transparent" />

              {filteredBookmarks.map((item) => (
                <div key={item.id} className="relative group/item">
                  {/* Timeline Bullet indicator point */}
                  <div className="absolute -left-[23px] top-6 w-3 h-3 rounded-full border border-white bg-brand-yellow shadow-inner z-10 group-hover/item:scale-125 transition-transform" />

                  {/* Bookmark Main body Card structure */}
                  <div className="bg-white border border-gray-100/80 rounded-3xl p-5 shadow-xs hover:shadow-md hover:border-gray-200 transition-all flex flex-col gap-4">
                    {/* Top detail stripe - Agent Name & Date */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5 overflow-hidden">
                        <span className="text-[8px] font-black uppercase text-brand-slate opacity-40 leading-none">Origin : </span>
                        <span className="text-[9px] font-black text-[#152A55] tracking-tight bg-brand-blue/5 border border-brand-blue/10 px-2 py-1 rounded-md max-w-[160px] truncate leading-none">
                          {item.agentName}
                        </span>
                      </div>
                      <span className="text-[9px] font-bold text-gray-300 whitespace-nowrap">{item.timestamp}</span>
                    </div>

                    {/* Bookmark core Content area */}
                    {item.type === 'prompt' ? (
                      /* Prompt View Card representation */
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gray-50 border border-gray-150 flex items-center justify-center text-[#152A55] shrink-0">
                          <MessageSquare className="w-4 h-4" />
                        </div>
                        <div className="flex-1">
                          <p className="text-xs font-bold text-brand-blue leading-relaxed">{item.title}</p>
                          {item.content && (
                            <p className="text-[10px] text-brand-slate mt-1.5 opacity-60 italic max-h-16 overflow-hidden text-ellipsis line-clamp-2">
                              "{item.content}"
                            </p>
                          )}
                        </div>
                      </div>
                    ) : (
                      /* Generative Asset Graphic Card representation matching Metro Hub styling */
                      <div className="flex items-center gap-4 bg-gray-50/40 border border-gray-100 rounded-2xl p-3 relative overflow-hidden">
                        {/* Interactive thumbnail */}
                        {item.imageUri ? (
                          <div className="w-14 h-14 rounded-xl bg-white border border-gray-100 overflow-hidden shrink-0 shadow-inner group">
                            <img src={item.imageUri} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" referrerPolicy="no-referrer" />
                          </div>
                        ) : (
                          <div className="w-14 h-14 rounded-xl bg-gradient-to-tr from-brand-yellow/15 to-brand-green/10 flex items-center justify-center shrink-0">
                            <Sparkles className="w-5 h-5 text-brand-yellow" />
                          </div>
                        )}
                        <div className="flex-1 overflow-hidden">
                          <p className="text-[11px] font-black text-brand-blue truncate tracking-tight">{item.title}</p>
                          <p className="text-[9px] font-bold text-[#152A55]/70 truncate mt-1">Metro Hub Generative Output</p>
                        </div>
                        {/* Decorative background logo */}
                        <div className="absolute right-2 bottom-0 text-[32px] font-black text-brand-blue/2 opacity-5 select-none font-sans pointer-events-none">
                          METRO
                        </div>
                      </div>
                    )}

                    {/* Action buttons for copying, launching, or delete. */}
                    <div className="flex items-center justify-end gap-2 pt-3 border-t border-gray-50">
                      {/* Copy prompt logic */}
                      <button 
                        onClick={() => handleCopy(item.id, item.type === 'prompt' ? item.title : item.content)}
                        className="h-8 px-3 rounded-lg border border-gray-100 text-brand-slate hover:text-brand-blue hover:bg-gray-50 transition-all text-[9px] font-black uppercase flex items-center gap-1.5 cursor-pointer"
                        title="Copy text to clipboard"
                      >
                        {copiedId === item.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-green-500" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>

                      {/* Import/use into chat logic */}
                      {onUseBookmark && item.type === 'prompt' && (
                        <button 
                          onClick={() => onUseBookmark(item.title)}
                          className="h-8 px-3 bg-brand-blue text-white rounded-lg hover:bg-brand-blue/90 transition-all text-[9px] font-black uppercase flex items-center gap-1.5 cursor-pointer shadow-xs"
                          title="Inject into input box"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Use Prompt</span>
                        </button>
                      )}

                      {/* Remove pin bookmark */}
                      <button 
                        onClick={() => onRemoveBookmark(item.id)}
                        className="w-8 h-8 rounded-lg border border-red-100 text-red-500 hover:bg-red-50 transition-all flex items-center justify-center cursor-pointer"
                        title="Delete Bookmark"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </>
  );
};
