import { create } from 'zustand';
export type AppType = 'chat' | 'weather' | 'settings' | 'browser';
export interface WindowInstance {
  id: string;
  title: string;
  type: AppType;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  x: number;
  y: number;
  width: number;
  height: number;
}
interface WindowState {
  windows: WindowInstance[];
  highestZIndex: number;
  openWindow: (type: AppType, title: string) => void;
  closeWindow: (id: string) => void;
  minimizeWindow: (id: string) => void;
  focusWindow: (id: string) => void;
  toggleMaximize: (id: string) => void;
  updatePosition: (id: string, x: number, y: number) => void;
}
export const useWindowStore = create<WindowState>((set) => ({
  windows: [],
  highestZIndex: 10,
  openWindow: (type, title) => set((state) => {
    const existing = state.windows.find(w => w.type === type);
    if (existing) {
      // If already exists, just focus it
      const newZ = state.highestZIndex + 1;
      return {
        highestZIndex: newZ,
        windows: state.windows.map(w => 
          w.id === existing.id ? { ...w, isMinimized: false, zIndex: newZ } : w
        )
      };
    }
    const newZ = state.highestZIndex + 1;
    const newWindow: WindowInstance = {
      id: Math.random().toString(36).substring(7),
      title,
      type,
      isOpen: true,
      isMinimized: false,
      isMaximized: false,
      zIndex: newZ,
      x: 100 + (state.windows.length * 30),
      y: 100 + (state.windows.length * 30),
      width: 600,
      height: 450,
    };
    return {
      windows: [...state.windows, newWindow],
      highestZIndex: newZ
    };
  }),
  closeWindow: (id) => set((state) => ({
    windows: state.windows.filter(w => w.id !== id)
  })),
  minimizeWindow: (id) => set((state) => ({
    windows: state.windows.map(w => w.id === id ? { ...w, isMinimized: true } : w)
  })),
  focusWindow: (id) => set((state) => {
    const newZ = state.highestZIndex + 1;
    return {
      highestZIndex: newZ,
      windows: state.windows.map(w => w.id === id ? { ...w, zIndex: newZ, isMinimized: false } : w)
    };
  }),
  toggleMaximize: (id) => set((state) => ({
    windows: state.windows.map(w => w.id === id ? { ...w, isMaximized: !w.isMaximized } : w)
  })),
  updatePosition: (id, x, y) => set((state) => ({
    windows: state.windows.map(w => w.id === id ? { ...w, x, y } : w)
  })),
}));