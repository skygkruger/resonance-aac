// Symbol Types
export type SymbolLibrary = 'arasaac' | 'mulberry' | 'opensymbols' | 'custom';

export interface Symbol {
  id: string;
  library: SymbolLibrary;
  name: string;
  image_uri: string;
  tags: string[];
  locale: string;
}

// Message/Sentence Types
export interface SentenceSymbol {
  symbol: Symbol;
  modifier?: string; // +ed, +ing, etc.
}

export interface Sentence {
  id: string;
  symbols: SentenceSymbol[];
  spoken_at?: Date;
  created_at: Date;
}
