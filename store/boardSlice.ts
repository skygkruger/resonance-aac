import { StateCreator } from 'zustand';
import type { Board, Button, Symbol, SentenceSymbol } from '../types';

export interface BoardSlice {
  // Current board state
  currentBoard: Board | null;
  boards: Board[];

  // Message composition
  currentMessage: SentenceSymbol[];
  messageHistory: SentenceSymbol[][];

  // Actions
  setCurrentBoard: (board: Board | null) => void;
  addBoard: (board: Board) => void;
  updateBoard: (id: string, updates: Partial<Board>) => void;
  deleteBoard: (id: string) => void;

  // Message actions
  addSymbolToMessage: (symbol: Symbol) => void;
  removeLastSymbol: () => void;
  clearMessage: () => void;
  saveMessageToHistory: () => void;
}

export const createBoardSlice: StateCreator<BoardSlice> = (set, get) => ({
  currentBoard: null,
  boards: [],
  currentMessage: [],
  messageHistory: [],

  setCurrentBoard: (board) => set({ currentBoard: board }),

  addBoard: (board) =>
    set((state) => ({
      boards: [...state.boards, board],
    })),

  updateBoard: (id, updates) =>
    set((state) => ({
      boards: state.boards.map((b) =>
        b.id === id ? { ...b, ...updates, updated_at: new Date() } : b
      ),
      currentBoard:
        state.currentBoard?.id === id
          ? { ...state.currentBoard, ...updates, updated_at: new Date() }
          : state.currentBoard,
    })),

  deleteBoard: (id) =>
    set((state) => ({
      boards: state.boards.filter((b) => b.id !== id),
      currentBoard: state.currentBoard?.id === id ? null : state.currentBoard,
    })),

  addSymbolToMessage: (symbol) =>
    set((state) => ({
      currentMessage: [...state.currentMessage, { symbol }],
    })),

  removeLastSymbol: () =>
    set((state) => ({
      currentMessage: state.currentMessage.slice(0, -1),
    })),

  clearMessage: () => set({ currentMessage: [] }),

  saveMessageToHistory: () =>
    set((state) => {
      if (state.currentMessage.length === 0) return state;
      return {
        messageHistory: [state.currentMessage, ...state.messageHistory].slice(0, 50), // Keep last 50
        currentMessage: [],
      };
    }),
});
