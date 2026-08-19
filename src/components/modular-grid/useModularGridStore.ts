import { create } from 'zustand';
import { WidgetItem, WidgetSize } from './types';

export const INITIAL_WIDGETS: WidgetItem[] = [
  { id: 'hs', type: 'healthScore', size: 'large', tint: 'green', title: 'Health Score', icon: 'heart-pulse' },
  { id: 'sleep', type: 'sleep', size: 'medium', tint: 'peach', title: 'Sono Reparador', icon: 'sleep' },
  { id: 'water', type: 'water', size: 'small', tint: 'blue', title: 'Hidratação', icon: 'water' },
  { id: 'food', type: 'food', size: 'small', tint: 'pink', title: 'Nutrição', icon: 'food' },
  { id: 'exercise', type: 'exercise', size: 'medium', tint: 'green', title: 'Atividade Física', icon: 'fitness' },
  { id: 'heart', type: 'heart', size: 'small', tint: 'orange', title: 'Check-in Rápido', icon: 'heart' },
  { id: 'exams', type: 'exams', size: 'small', tint: 'purple', title: 'Exames IA', icon: 'document' },
  { id: 'card', type: 'card', size: 'large', tint: 'white', title: 'Carteirinha Digital', icon: 'card' },
];

export interface ModularGridState {
  widgets: WidgetItem[];
  isEditMode: boolean;
  activeDragId: string | null;

  setEditMode: (value: boolean) => void;
  toggleEditMode: () => void;
  setActiveDragId: (id: string | null) => void;
  resizeWidget: (id: string, newSize: WidgetSize) => void;
  reorderWidgets: (fromIndex: number, toIndex: number) => void;
  removeWidget: (id: string) => void;
  addWidget: (item: WidgetItem) => void;
  resetToDefault: () => void;
}

export const useModularGridStore = create<ModularGridState>((set) => ({
  widgets: INITIAL_WIDGETS,
  isEditMode: false,
  activeDragId: null,

  setEditMode: (value) => set({ isEditMode: value }),
  toggleEditMode: () => set((state) => ({ isEditMode: !state.isEditMode })),
  setActiveDragId: (id) => set({ activeDragId: id }),

  resizeWidget: (id, newSize) =>
    set((state) => ({
      widgets: state.widgets.map((w) => (w.id === id ? { ...w, size: newSize } : w)),
    })),

  reorderWidgets: (fromIndex, toIndex) =>
    set((state) => {
      if (
        fromIndex < 0 ||
        fromIndex >= state.widgets.length ||
        toIndex < 0 ||
        toIndex >= state.widgets.length
      ) {
        return state;
      }
      const updated = [...state.widgets];
      const [movedItem] = updated.splice(fromIndex, 1);
      updated.splice(toIndex, 0, movedItem);
      return { widgets: updated };
    }),

  removeWidget: (id) =>
    set((state) => ({
      widgets: state.widgets.filter((w) => w.id !== id),
    })),

  addWidget: (item) =>
    set((state) => ({
      widgets: [...state.widgets, item],
    })),

  resetToDefault: () =>
    set({
      widgets: INITIAL_WIDGETS,
      isEditMode: false,
      activeDragId: null,
    }),
}));
