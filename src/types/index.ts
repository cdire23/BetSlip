// Game interface
export interface Game {
  id: number;
  homeTeam: string;
  awayTeam: string;
  startTime: string;
  odds: {
    home: number;
    away: number;
  };
}

// Bet interface
export interface Bet {
  id: string;
  gameId: number;
  team: "home" | "away";
  teamName: string;
  odds: number;
  amount: number;
  potentialPayout: number;
}

// BetSlip interface
export interface BetSlip {
  bets: Bet[];
  totalPayout: number;
}

// API Response interfaces
export interface GamesResponse {
  games: Game[];
}

export interface BetSlipResponse {
  betslip: BetSlip;
}
