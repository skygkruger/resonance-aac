// Board and Button Types
export interface GridConfig {
  rows: number;
  columns: number;
  gap: number;
}

export type ButtonAction =
  | { type: 'speak' }
  | { type: 'navigate'; board_id: string }
  | { type: 'clear' }
  | { type: 'backspace' }
  | { type: 'modifier'; value: string }; // +ed, +ing, etc.

export interface Button {
  id: string;
  board_id: string;
  position: { row: number; col: number };
  label: string;
  vocalization?: string; // what to speak (if different from label)
  symbol_id?: string;
  custom_image_uri?: string;
  background_color?: string;
  action: ButtonAction;
}

export interface Board {
  id: string;
  user_id: string;
  name: string;
  description?: string;
  grid: GridConfig;
  buttons: Button[];
  parent_id?: string; // for folders
  is_core: boolean; // system-provided vs custom
  created_at: Date;
  updated_at: Date;
}
