import React from "react";
import { Game } from "../types";

interface GameCardProps {
  game: Game;
  onAddBet: (
    gameId: number,
    team: "home" | "away",
    teamName: string,
    odds: number
  ) => void;
}

const GameCard: React.FC<GameCardProps> = ({ game, onAddBet }) => {
  // TODO: Implement GameCard component
  // Requirements:
  // 1. Display home team vs away team
  // 2. Show formatted start time
  // 3. Display odds for both teams with proper formatting
  // 4. Add bet buttons for both teams
  // 5. Handle button clicks to add bets

  return (
    <div className="game-card">
      <h3>TODO: Implement GameCard</h3>
      <p>Game ID: {game.id}</p>
      <p>
        Teams: {game.awayTeam} @ {game.homeTeam}
      </p>
      <p>Time: {game.startTime}</p>
      <p>
        Odds: Home {game.odds.home}, Away {game.odds.away}
      </p>
      {/* TODO: Add proper styling and functionality */}
    </div>
  );
};

export default GameCard;
