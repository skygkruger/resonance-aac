import { useCallback } from 'react';
import { useStore } from '../store';
import type { Board, Symbol } from '../types';

export function useBoard() {
  const currentBoard = useStore((state) => state.currentBoard);
  const boards = useStore((state) => state.boards);
  const currentMessage = useStore((state) => state.currentMessage);
  const messageHistory = useStore((state) => state.messageHistory);

  const setCurrentBoard = useStore((state) => state.setCurrentBoard);
  const addBoard = useStore((state) => state.addBoard);
  const updateBoard = useStore((state) => state.updateBoard);
  const deleteBoard = useStore((state) => state.deleteBoard);

  const addSymbolToMessage = useStore((state) => state.addSymbolToMessage);
  const removeLastSymbol = useStore((state) => state.removeLastSymbol);
  const clearMessage = useStore((state) => state.clearMessage);
  const saveMessageToHistory = useStore((state) => state.saveMessageToHistory);

  const navigateToBoard = useCallback(
    (boardId: string) => {
      const board = boards.find((b) => b.id === boardId);
      if (board) {
        setCurrentBoard(board);
      }
    },
    [boards, setCurrentBoard]
  );

  const handleSymbolPress = useCallback(
    (symbol: Symbol) => {
      addSymbolToMessage(symbol);
    },
    [addSymbolToMessage]
  );

  return {
    // State
    currentBoard,
    boards,
    currentMessage,
    messageHistory,

    // Board actions
    setCurrentBoard,
    addBoard,
    updateBoard,
    deleteBoard,
    navigateToBoard,

    // Message actions
    addSymbolToMessage,
    handleSymbolPress,
    removeLastSymbol,
    clearMessage,
    saveMessageToHistory,
  };
}
