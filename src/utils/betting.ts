// TODO: Implement utility functions for bet calculations

/**
 * Convert American odds to decimal odds
 * American odds: -120 = 1.83, +110 = 2.10
 */
export const americanToDecimal = (americanOdds: number): number => {
  // TODO: Implement this function
  // Hint:
  // - For negative odds: (100 / Math.abs(odds)) + 1
  // - For positive odds: (odds / 100) + 1
  return 0;
};

/**
 * Calculate potential payout from bet amount and odds
 */
export const calculatePayout = (amount: number, odds: number): number => {
  // TODO: Implement this function
  // Hint: amount * americanToDecimal(odds)
  return 0;
};

/**
 * Format odds for display (add + for positive odds)
 */
export const formatOdds = (odds: number): string => {
  // TODO: Implement this function
  // Hint: Add '+' prefix for positive odds
  return odds.toString();
};

/**
 * Format currency for display
 */
export const formatCurrency = (amount: number): string => {
  // TODO: Implement this function
  return `$${amount.toFixed(2)}`;
};
