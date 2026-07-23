import React from 'react';
import { 
  X, 
  Bell, 
  CheckCheck, 
  Clock, 
  ToggleLeft, 
  ToggleRight 
} from 'lucide-react';
import { NotificationItem, ReminderSetting } from '../types';

interface NotificationCenterProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: NotificationItem[];
  reminders: ReminderSetting[];
  onMarkAllRead: () => void;
  onToggleReminder: (reminderId: string) => void;
}

export const NotificationCenter: React.FC<NotificationCenterProps> = ({
  isOpen,
  onClose,
  notifications,
  reminders,
  onMarkAllRead,
  onToggleReminder,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end p-2 sm:p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
      <div className="relative w-full max-w-sm h-full max-h-[90vh] bg-white dark:bg-[#2D3A30] border border-[#E0E8E2] dark:border-[#3D4D41] rounded-3xl p-5 text-[#2D3A30] dark:text-[#F1F5F2] shadow-2xl flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-[#F1F5F2] dark:border-[#3D4D41]">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-[#4A7C59]" />
            <h3 className="font-bold text-base text-[#1A2E1C] dark:text-white">Notifications & Reminders</h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-[#F1F5F2] dark:hover:bg-[#1A2E1C] text-[#7A8C7F]">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto py-4 space-y-5 scrollbar-thin">
          
          {/* Section 1: Push Notifications Feed */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-[#7A8C7F] dark:text-[#8FB996] uppercase tracking-wider">
                Recent Alerts
              </span>
              <button
                onClick={onMarkAllRead}
                className="text-[11px] text-[#4A7C59] dark:text-[#8FB996] font-bold hover:underline flex items-center gap-1"
              >
                <CheckCheck className="w-3.5 h-3.5" />
                <span>Mark all read</span>
              </button>
            </div>

            {notifications.length === 0 ? (
              <p className="text-xs text-[#7A8C7F] italic py-2">No active notifications</p>
            ) : (
              notifications.map((notif) => (
                <div
                  key={notif.id}
                  className={`p-3 rounded-2xl border text-xs transition-all ${
                    notif.read
                      ? 'bg-[#F8FAF9] dark:bg-[#1A2E1C] border-[#E0E8E2] dark:border-[#3D4D41] text-[#7A8C7F]'
                      : 'bg-[#E5EEE8] dark:bg-[#1A2E1C] border-[#4A7C59] text-[#1A2E1C] dark:text-white font-semibold shadow-xs'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-bold text-[#4A7C59] dark:text-[#8FB996]">{notif.title}</span>
                    <span className="text-[10px] text-[#7A8C7F]">{notif.timestamp}</span>
                  </div>
                  <p className="text-xs leading-relaxed">{notif.body}</p>
                </div>
              ))
            )}
          </div>

          {/* Section 2: Local Eco Goal Reminders */}
          <div className="space-y-3 pt-2 border-t border-[#F1F5F2] dark:border-[#3D4D41]">
            <span className="text-[10px] font-bold text-[#7A8C7F] dark:text-[#8FB996] uppercase tracking-wider flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#4A7C59]" />
              <span>Personalized Goal Reminders</span>
            </span>

            {reminders.map((rem) => (
              <div
                key={rem.id}
                className="p-3.5 rounded-2xl bg-[#F8FAF9] dark:bg-[#1A2E1C] border border-[#E0E8E2] dark:border-[#3D4D41] flex items-center justify-between gap-3 text-xs"
              >
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#1A2E1C] dark:text-white">{rem.title}</span>
                    <span className="text-[10px] text-[#7A4B2E] dark:text-[#F9D4BB] font-mono font-bold bg-[#F9D4BB]/40 dark:bg-[#2D3A30] px-2 py-0.5 rounded-full border border-[#F0C4A5] dark:border-[#3D4D41]">
                      {rem.time}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#7A8C7F] dark:text-[#8FB996]">{rem.description}</p>
                </div>

                <button
                  onClick={() => onToggleReminder(rem.id)}
                  className="text-[#4A7C59] shrink-0 transition-colors"
                >
                  {rem.enabled ? (
                    <ToggleRight className="w-7 h-7 text-[#4A7C59]" />
                  ) : (
                    <ToggleLeft className="w-7 h-7 text-[#7A8C7F]" />
                  )}
                </button>
              </div>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
};
