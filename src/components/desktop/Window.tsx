import React from 'react';
import { motion, useDragControls } from 'framer-motion';
import { X, Minus, Square } from 'lucide-react';
import { useWindowStore, WindowInstance } from '@/store/useWindowStore';
import { cn } from '@/lib/utils';
interface WindowProps {
  window: WindowInstance;
  children: React.ReactNode;
}
export function Window({ window, children }: WindowProps) {
  const closeWindow = useWindowStore(s => s.closeWindow);
  const focusWindow = useWindowStore(s => s.focusWindow);
  const minimizeWindow = useWindowStore(s => s.minimizeWindow);
  const toggleMaximize = useWindowStore(s => s.toggleMaximize);
  const updatePosition = useWindowStore(s => s.updatePosition);
  const controls = useDragControls();
  if (window.isMinimized) return null;
  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ 
        scale: 1, 
        opacity: 1,
        x: window.isMaximized ? 0 : window.x,
        y: window.isMaximized ? 32 : window.y,
        width: window.isMaximized ? '100%' : window.width,
        height: window.isMaximized ? 'calc(100% - 32px - 80px)' : window.height,
      }}
      drag={!window.isMaximized}
      dragListener={false}
      dragControls={controls}
      dragMomentum={false}
      onDragEnd={(_, info) => {
        updatePosition(window.id, window.x + info.offset.x, window.y + info.offset.y);
      }}
      onPointerDown={() => focusWindow(window.id)}
      style={{ zIndex: window.zIndex }}
      className={cn(
        "absolute flex flex-col overflow-hidden bg-white/10 dark:bg-black/40 backdrop-blur-3xl border border-white/20 shadow-2xl transition-shadow duration-300",
        window.isMaximized ? "rounded-none" : "rounded-xl",
        "ring-1 ring-black/5"
      )}
    >
      {/* Title Bar */}
      <div 
        className="h-10 flex items-center justify-between px-4 bg-white/5 border-b border-white/10 select-none cursor-default"
        onPointerDown={(e) => controls.start(e)}
      >
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5 mr-4">
            <button 
              onClick={(e) => { e.stopPropagation(); closeWindow(window.id); }}
              className="w-3 h-3 rounded-full bg-[#ff5f56] hover:brightness-90 flex items-center justify-center group"
            >
              <X size={8} className="text-black/50 opacity-0 group-hover:opacity-100" />
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); minimizeWindow(window.id); }}
              className="w-3 h-3 rounded-full bg-[#ffbd2e] hover:brightness-90 flex items-center justify-center group"
            >
              <Minus size={8} className="text-black/50 opacity-0 group-hover:opacity-100" />
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); toggleMaximize(window.id); }}
              className="w-3 h-3 rounded-full bg-[#27c93f] hover:brightness-90 flex items-center justify-center group"
            >
              <Square size={6} className="text-black/50 opacity-0 group-hover:opacity-100" />
            </button>
          </div>
          <span className="text-xs font-semibold text-white/70 tracking-wide uppercase">
            {window.title}
          </span>
        </div>
      </div>
      {/* Content Area */}
      <div className="flex-1 overflow-auto relative">
        {children}
      </div>
    </motion.div>
  );
}