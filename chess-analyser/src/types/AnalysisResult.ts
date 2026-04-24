export interface AnalyzedGame {
  white: string | null;
  black: string | null;
  event?: string | null;
  date?: string | null;
  missed_best_move_fen: string[];
}

export interface AnalysisResult {
  game_count: number;
  games: AnalyzedGame[];
}
