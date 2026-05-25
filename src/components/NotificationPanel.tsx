import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  X, 
  Sparkles, 
  Zap, 
  ShieldCheck, 
  Layout, 
  RefreshCcw, 
  Check, 
  CheckCheck,
  Bell,
  TrendingUp,
  FileText
} from 'lucide-react';

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  type: 'update' | 'feature' | 'security' | 'design';
  timestamp: string;
  version?: string;
  isNew?: boolean;
}

interface NotificationPanelProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: NotificationItem[];
  onMarkAsRead: (id: string) => void;
  onMarkAllAsRead: () => void;
}

export const NotificationPanel = ({
  isOpen,
  onClose,
  notifications,
  onMarkAsRead,
  onMarkAllAsRead
}: NotificationPanelProps) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'feature' | 'update'>('all');

  const filteredNotifications = notifications.filter(item => {
    if (activeFilter === 'all') return true;
    return item.type === activeFilter;
  });

  const unreadCount = notifications.filter(n => n.isNew).length;

  if (!isOpen) return null;

  const getTypeStyles = (type: string) => {
    switch (type) {
      case 'feature':
        return {
          icon: <Sparkles className="w-4 h-4" />,
          bgColor: 'bg-green-50 text-green-600 border-green-150',
          badgeText: 'ฟีเจอร์ใหม่',
          iconBg: 'bg-green-100 text-green-700'
        };
      case 'update':
        return {
          icon: <Zap className="w-4 h-4" />,
          bgColor: 'bg-orange-50 text-orange-600 border-orange-150',
          badgeText: 'อัปเดตระบบ',
          iconBg: 'bg-orange-100 text-orange-700'
        };
      case 'security':
        return {
          icon: <ShieldCheck className="w-4 h-4" />,
          bgColor: 'bg-blue-50 text-blue-600 border-blue-150',
          badgeText: 'ความปลอดภัย',
          iconBg: 'bg-blue-100 text-blue-700'
        };
      case 'design':
      default:
        return {
          icon: <Layout className="w-4 h-4" />,
          bgColor: 'bg-purple-50 text-purple-600 border-purple-150',
          badgeText: 'ปรับแต่งระบบ',
          iconBg: 'bg-purple-100 text-purple-700'
        };
    }
  };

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
        <header className="p-6 border-b border-gray-100 shrink-0 flex items-center justify-between bg-gradient-to-r from-brand-blue/[0.02] to-transparent">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-brand-yellow/15 flex items-center justify-center text-[#d19c1d]">
              <Bell className="w-5 h-5 fill-current" />
            </div>
            <div>
              <h3 className="text-base font-black tracking-tight text-brand-blue mb-0.5">ระบบอัปเดต & อะไรใหม่ๆ</h3>
              <p className="text-[9px] font-black text-brand-slate uppercase tracking-widest opacity-40 leading-none">System Updates & What's New</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-10 h-10 rounded-2xl bg-gray-50 flex items-center justify-center text-brand-blue hover:bg-gray-100 transition-all cursor-pointer border border-gray-100 hover:scale-105 active:scale-95"
            title="ปิดหน้าต่าง"
          >
            <X className="w-5 h-5" />
          </button>
        </header>

        {/* Action Row containing Filters & Mark all as Read */}
        <div className="px-6 py-4 border-b border-gray-50 bg-gray-50/20 shrink-0 flex items-center justify-between">
          <div className="flex bg-gray-100 rounded-2xl p-1 gap-1 border border-gray-150/30">
            <button
              onClick={() => setActiveFilter('all')}
              className={`px-3 py-1.5 rounded-xl text-[10px] font-extrabold transition-all cursor-pointer uppercase ${
                activeFilter === 'all' 
                  ? 'bg-white text-brand-blue shadow-xs' 
                  : 'text-brand-slate hover:text-brand-blue'
              }`}
            >
              ทั้งหมด
            </button>
            <button
              onClick={() => setActiveFilter('feature')}
              className={`px-3 py-1.5 rounded-xl text-[10px] font-extrabold transition-all cursor-pointer uppercase ${
                activeFilter === 'feature' 
                  ? 'bg-white text-brand-blue shadow-xs' 
                  : 'text-brand-slate hover:text-brand-blue'
              }`}
            >
              ฟีเจอร์ใหม่
            </button>
            <button
              onClick={() => setActiveFilter('update')}
              className={`px-3 py-1.5 rounded-xl text-[10px] font-extrabold transition-all cursor-pointer ${
                activeFilter === 'update' 
                  ? 'bg-white text-brand-blue shadow-xs' 
                  : 'text-brand-slate hover:text-brand-blue'
              }`}
            >
              อัปเดตระบบ
            </button>
          </div>

          {unreadCount > 0 && (
            <button
              onClick={onMarkAllAsRead}
              className="px-3 py-2 text-[10px] font-extrabold text-brand-blue hover:text-brand-yellow flex items-center gap-1.5 rounded-xl hover:bg-gray-50 border border-transparent hover:border-gray-100 transition-all cursor-pointer"
            >
              <CheckCheck className="w-3.5 h-3.5" />
              อ่านทั้งหมด
            </button>
          )}
        </div>

        {/* Notification details listing */}
        <div className="flex-1 overflow-y-auto p-6 scrollbar-custom space-y-4">
          {filteredNotifications.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-4">
              <p className="text-xs font-black text-brand-slate opacity-40 mb-1">ไม่พบข้อมูลการอัปเดต</p>
              <p className="text-[9px] text-gray-400 uppercase tracking-widest leading-relaxed">กรองข้อมูลอื่น หรือกลับมาตรวจสอบใหม่ในภายหลัง</p>
            </div>
          ) : (
            filteredNotifications.map((item) => {
              const styles = getTypeStyles(item.type);
              return (
                <div 
                  key={item.id} 
                  onClick={() => item.isNew && onMarkAsRead(item.id)}
                  className={`relative border rounded-3xl p-5 shadow-xs transition-all duration-300 flex flex-col gap-3 group/item cursor-pointer leading-relaxed ${
                    item.isNew 
                      ? 'bg-brand-blue/[0.015] border-brand-blue/20 hover:border-brand-blue/30' 
                      : 'bg-white border-gray-100 hover:border-gray-250 hover:bg-gray-50/10'
                  }`}
                >
                  {/* Status Indicator Bar */}
                  {item.isNew && (
                    <div className="absolute top-6 left-0 w-1 h-8 bg-brand-yellow rounded-r-full" />
                  )}

                  {/* Header Row */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`w-8 h-8 rounded-xl ${styles.iconBg} flex items-center justify-center`}>
                        {styles.icon}
                      </div>
                      <div className="flex flex-col">
                        <span className={`text-[8.5px] font-black uppercase px-2 py-0.5 rounded-md border text-center ${styles.bgColor}`}>
                          {styles.badgeText}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-[9px] font-bold text-gray-400">
                      {item.version && (
                        <span className="font-mono bg-gray-100 px-1.5 py-0.5 rounded text-gray-500 border border-gray-200">
                          {item.version}
                        </span>
                      )}
                      <span>{item.timestamp}</span>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <div>
                    <h4 className="text-[12.5px] font-extrabold text-brand-blue leading-snug flex items-center gap-2 mb-1.5 group-hover/item:text-brand-blue">
                      {item.title}
                      {item.isNew && (
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-yellow inline-block animate-ping" />
                      )}
                    </h4>
                    <p className="text-[11px] text-brand-slate opacity-75 font-medium leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Read action inside card */}
                  {item.isNew && (
                    <div className="flex justify-end pt-2 border-t border-dashed border-gray-100">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          onMarkAsRead(item.id);
                        }}
                        className="text-[9px] font-black text-brand-blue/60 hover:text-brand-blue flex items-center gap-1 cursor-pointer py-1 px-2 rounded-lg hover:bg-gray-100/50 transition-colors"
                      >
                        <Check className="w-3 h-3 text-brand-yellow stroke-[3]" />
                        ทำเครื่องหมายว่าอ่านแล้ว
                      </button>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <footer className="p-4 border-t border-gray-50 bg-gray-50/30 shrink-0 text-center text-[9px] font-bold text-gray-400">
          <div>เวอร์ชันปัจจุบันของแอปพลิเคชัน: v2.5.1-Enterprise</div>
          <div className="mt-0.5 text-brand-yellow font-black uppercase tracking-tight">MetroCat Corporate Suite</div>
        </footer>
      </motion.div>
    </>
  );
};
