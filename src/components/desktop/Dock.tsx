import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { MessageCircle, CloudSun, Settings, Globe, LayoutGrid } from 'lucide-react';
import { useWindowStore, AppType } from '@/store/useWindowStore';
const APPS: { type: AppType; title: string; icon: React.ReactNode; color: string }[] = [
  { type: 'chat', title: 'AI Chat', icon: <MessageCircle size={24} />, color: 'bg-blue-500' },
  { type: 'weather', title: 'Weather', icon: <CloudSun size={24} />, color: 'bg-sky-400' },
  { type: 'browser', title: 'Browser', icon: <Globe size={24} />, color: 'bg-orange-500' },
  { type: 'settings', title: 'Settings', icon: <Settings size={24} />, color: 'bg-gray-500' },
];
function DockIcon({ app, mouseX }: { app: typeof APPS[0], mouseX: any }) {
  const openWindow = useWindowStore(s => s.openWindow);
  const ref = React.useRef<HTMLDivElement>(null);
  const distance = useTransform(mouseX, (val: number) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });
  const widthSync = useTransform(distance, [-150, 0, 150], [48, 84, 48]);
  const width = useSpring(widthSync, { mass: 0.1, stiffness: 150, damping: 12 });
  return (
    <motion.div
      ref={ref}
      style={{ width }}
      onClick={() => openWindow(app.type, app.title)}
      className={`aspect-square rounded-2xl ${app.color} flex items-center justify-center text-white shadow-lg cursor-pointer hover:brightness-110 active:scale-90 transition-all`}
      whileHover={{ y: -10 }}
    >
      {app.icon}
    </motion.div>
  );
}
export function Dock() {
  const mouseX = useMotionValue(Infinity);
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[10000]">
      <motion.div
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="flex items-end gap-3 px-4 py-3 rounded-3xl bg-white/10 dark:bg-black/30 backdrop-blur-2xl border border-white/20 shadow-2xl h-18"
      >
        {APPS.map((app) => (
          <DockIcon key={app.type} app={app} mouseX={mouseX} />
        ))}
        <div className="w-px h-10 bg-white/20 mx-1 self-center" />
        <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-white/50 cursor-default">
          <LayoutGrid size={24} />
        </div>
      </motion.div>
    </div>
  );
}