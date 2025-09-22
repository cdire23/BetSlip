import React from "react";
import { Bet } from "../types";

interface BetSlipCardProps {
  betSlip: {
    bets: Bet[];
    totalPayout: number;
  };
  onRemoveBet: (betId: string) => void;
  onUpdateBetAmount: (betId: string, amount: number) => void;
  onPlaceBets: () => void;
}

const BetSlipCard: React.FC<BetSlipCardProps> = ({
  betSlip,
  onRemoveBet,
  onUpdateBetAmount,
  onPlaceBets,
}) => {
  // TODO: Implement BetSlipCard component
  // Requirements:
  // 1. Display all bets in the slip
  // 2. Show bet amount input for each bet
  // 3. Display potential payout for each bet
  // 4. Show total potential payout
  // 5. Add remove bet functionality
  // 6. Add place bets button
  // 7. Validate bet amounts (minimum $1, maximum $1000)

  return (
    <div className="betslip-card">
      <h2>Bet Slip</h2>
      {betSlip.bets.length === 0 ? (
        <p>No bets in slip. Add some bets to get started!</p>
      ) : (
        <div>
          <h3>TODO: Implement bet list</h3>
          <p>Bets count: {betSlip.bets.length}</p>
          <p>Total payout: ${betSlip.totalPayout}</p>
          {/* TODO: Add proper bet display and functionality */}
        </div>
      )}
    </div>
  );
};

export default BetSlipCard;
