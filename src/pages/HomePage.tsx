import React, { useEffect } from 'react';
import { Toaster } from '@/components/ui/sonner';
import { MenuBar } from '@/components/desktop/MenuBar';
import { Dock } from '@/components/desktop/Dock';
import { Window } from '@/components/desktop/Window';
import { LiquidBackground } from '@/components/desktop/LiquidBackground';
import { ChatApp } from '@/components/apps/ChatApp';
import { WeatherApp } from '@/components/apps/WeatherApp';
import { useWindowStore } from '@/store/useWindowStore';
export function HomePage() {
  const windows = useWindowStore(s => s.windows);
  const openWindow = useWindowStore(s => s.openWindow);
  // Open default apps on first load
  useEffect(() => {
    if (windows.length === 0) {
      openWindow('chat', 'Aura AI Assistant');
    }
  }, []);
  return (
    <div className="h-screen w-screen overflow-hidden relative text-foreground selection:bg-cyan-500/30">
      <LiquidBackground />
      <MenuBar />
      <main className="relative w-full h-full pt-8">
        {windows.map((win) => (
          <Window key={win.id} window={win}>
            {win.type === 'chat' && <ChatApp />}
            {win.type === 'weather' && <WeatherApp />}
            {win.type === 'browser' && (
              <div className="h-full flex items-center justify-center text-white/20">
                <p>Browser module coming soon...</p>
              </div>
            )}
            {win.type === 'settings' && (
              <div className="h-full p-8 text-white">
                <h3 className="text-xl font-bold mb-4">System Settings</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                    <span>Dark Mode</span>
                    <div className="w-10 h-5 bg-blue-500 rounded-full relative">
                       <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full" />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </Window>
        ))}
      </main>
      <Dock />
      <div className="fixed bottom-2 right-4 text-[10px] text-white/20 pointer-events-none select-none">
        AuraOS Alpha 0.1.0 • Built with Cloudflare Agents
      </div>
      <Toaster richColors position="top-center" toastOptions={{ className: 'glass text-white' }} />
    </div>
  );
}