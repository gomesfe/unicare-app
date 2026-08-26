import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { DashboardModuleConfig, ModuleSize } from '../types/dashboard';

const DEFAULT_MODULES: DashboardModuleConfig[] = [
  { id: 'score', title: 'Health Score', icon: 'heart', description: 'Pontuação geral de saúde e órgãos', size: '2x2', enabled: true, order: 0 },
  { id: 'sleep', title: 'Sono', icon: 'sleep', description: 'Monitoramento de descanso diário', size: '2x1', enabled: true, order: 1 },
  { id: 'hydration', title: 'Hidratação', icon: 'water', description: 'Registro diário de água', size: '1x1', enabled: true, order: 2 },
  { id: 'checkin', title: 'Check-in de Humor', icon: 'mood', description: 'Registro emocional e de sintomas', size: '1x1', enabled: true, order: 3 },
  { id: 'exams', title: 'Exames com IA', icon: 'exams', description: 'Scanner e relatórios inteligentes', size: '2x1', enabled: true, order: 4 },
  { id: 'medications', title: 'Medicamentos', icon: 'medications', description: 'Lembretes e horários do dia', size: '1x1', enabled: true, order: 5 },
  { id: 'challenges', title: 'Desafio Ativo', icon: 'challenges', description: 'Metas e recompensas', size: '1x1', enabled: true, order: 6 },
  { id: 'card', title: 'Carteirinha Unimed', icon: 'card', description: 'Acesso rápido ao seu cartão virtual', size: '2x1', enabled: true, order: 7 },
];

const STORAGE_KEY = 'unicare_dashboard_layout_v1';

interface DashboardContextType {
  modules: DashboardModuleConfig[];
  isEditMode: boolean;
  toggleEditMode: () => void;
  setEditMode: (val: boolean) => void;
  resizeModule: (id: string, size?: ModuleSize) => void;
  moveModule: (id: string, direction: 'up' | 'down') => void;
  removeModule: (id: string) => void;
  addModule: (id: string) => void;
  resetLayout: () => void;
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

export const DashboardProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [modules, setModules] = useState<DashboardModuleConfig[]>(DEFAULT_MODULES);
  const [isEditMode, setIsEditMode] = useState<boolean>(false);

  // Load persisted layout on mount
  useEffect(() => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setModules(parsed);
          }
        }
      }
    } catch (e) {
      console.warn('Could not load dashboard layout from storage:', e);
    }
  }, []);

  // Save modules whenever updated
  const saveModules = useCallback((newModules: DashboardModuleConfig[]) => {
    setModules(newModules);
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(newModules));
      }
    } catch (e) {
      console.warn('Could not save dashboard layout:', e);
    }
  }, []);

  const toggleEditMode = useCallback(() => setIsEditMode((prev) => !prev), []);
  const setEditMode = useCallback((val: boolean) => setIsEditMode(val), []);

  const resizeModule = useCallback((id: string, nextSize?: ModuleSize) => {
    setModules((prevModules) => {
      const updated = prevModules.map((m) => {
        if (m.id === id) {
          let size: ModuleSize = nextSize || '1x1';
          if (!nextSize) {
            if (m.size === '1x1') size = '2x1';
            else if (m.size === '2x1') size = '2x2';
            else size = '1x1';
          }
          return { ...m, size };
        }
        return m;
      });
      try {
        if (typeof window !== 'undefined' && window.localStorage) {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        }
      } catch (e) {}
      return updated;
    });
  }, []);

  const moveModule = useCallback((id: string, direction: 'up' | 'down') => {
    setModules((prevModules) => {
      const enabledModules = [...prevModules].filter((m) => m.enabled).sort((a, b) => a.order - b.order);
      const index = enabledModules.findIndex((m) => m.id === id);
      if (index === -1) return prevModules;

      const targetIndex = direction === 'up' ? index - 1 : index + 1;
      if (targetIndex < 0 || targetIndex >= enabledModules.length) return prevModules;

      // Swap order values
      const tempOrder = enabledModules[index].order;
      enabledModules[index].order = enabledModules[targetIndex].order;
      enabledModules[targetIndex].order = tempOrder;

      const updatedMap = new Map(enabledModules.map((m) => [m.id, m]));
      const newModules = prevModules.map((m) => updatedMap.get(m.id) || m);

      try {
        if (typeof window !== 'undefined' && window.localStorage) {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(newModules));
        }
      } catch (e) {}
      return newModules;
    });
  }, []);

  const removeModule = useCallback((id: string) => {
    setModules((prev) => {
      const updated = prev.map((m) => (m.id === id ? { ...m, enabled: false } : m));
      try {
        if (typeof window !== 'undefined' && window.localStorage) {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        }
      } catch (e) {}
      return updated;
    });
  }, []);

  const addModule = useCallback((id: string) => {
    setModules((prev) => {
      const updated = prev.map((m) => (m.id === id ? { ...m, enabled: true } : m));
      try {
        if (typeof window !== 'undefined' && window.localStorage) {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        }
      } catch (e) {}
      return updated;
    });
  }, []);

  const resetLayout = useCallback(() => {
    saveModules(DEFAULT_MODULES);
  }, [saveModules]);

  const value = React.useMemo(
    () => ({
      modules,
      isEditMode,
      toggleEditMode,
      setEditMode,
      resizeModule,
      moveModule,
      removeModule,
      addModule,
      resetLayout,
    }),
    [
      modules,
      isEditMode,
      toggleEditMode,
      setEditMode,
      resizeModule,
      moveModule,
      removeModule,
      addModule,
      resetLayout,
    ]
  );

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = (): DashboardContextType => {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
};
