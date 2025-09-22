import { Game, BetSlip, Bet } from "../types";

const API_BASE = "http://localhost:3001";

// TODO: Implement API service functions

/**
 * Fetch all available games
 */
export const fetchGames = async (): Promise<Game[]> => {
  // TODO: Implement this function
  // Hint: Fetch from /games endpoint
  throw new Error("Not implemented");
};

/**
 * Fetch current bet slip
 */
export const fetchBetSlip = async (): Promise<BetSlip> => {
  // TODO: Implement this function
  // Hint: Fetch from /betslip endpoint
  throw new Error("Not implemented");
};

/**
 * Add a bet to the slip
 */
export const addBet = async (
  bet: Omit<Bet, "id" | "potentialPayout">
): Promise<BetSlip> => {
  // TODO: Implement this function
  // Hint: POST to /betslip endpoint
  throw new Error("Not implemented");
};

/**
 * Remove a bet from the slip
 */
export const removeBet = async (betId: string): Promise<BetSlip> => {
  // TODO: Implement this function
  // Hint: DELETE to /betslip/:betId endpoint
  throw new Error("Not implemented");
};
