import React, { useState, useEffect } from "react";
import GameCard from "./components/GameCard";
import BetSlipCard from "./components/BetSlipCard";
import { Game, Bet, BetSlip } from "./types";
import "./App.css";

const App: React.FC = () => {
  // TODO: Implement state management
  const [games, setGames] = useState<Game[]>([]);
  const [betSlip, setBetSlip] = useState<BetSlip>({ bets: [], totalPayout: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // TODO: TASK 1 - Implement data fetching (10 minutes)
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);

        // TODO: Import and call fetchGames from services/api
        // TODO: Import and call fetchBetSlip from services/api
        // TODO: Update state with fetched data
        // Example:
        // const games = await fetchGames();
        // const betSlip = await fetchBetSlip();
        // setGames(games);
        // setBetSlip(betSlip);

        console.log("TODO: Implement API calls to fetch games and betslip");
        setLoading(false); // REMOVE this line when implementing
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load data");
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // TODO: TASK 3 - Implement bet management functions (15 minutes)
  const handleAddBet = async (
    gameId: number,
    team: "home" | "away",
    teamName: string,
    odds: number
  ) => {
    try {
      setError(null);

      // TODO: Check if bet already exists for this game
      // TODO: Call addBet API function with default amount ($10)
      // TODO: Update betSlip state with response

      console.log("TODO: Implement add bet functionality", {
        gameId,
        team,
        teamName,
        odds,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add bet");
    }
  };

  // TODO: TASK 5 - Implement remove bet (7 minutes)
  const handleRemoveBet = async (betId: string) => {
    try {
      setError(null);

      // TODO: Call removeBet API function
      // TODO: Update betSlip state with response

      console.log("TODO: Implement remove bet", betId);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to remove bet");
    }
  };

  // TODO: TASK 4 - Implement bet amount update (8 minutes)
  const handleUpdateBetAmount = async (betId: string, amount: number) => {
    try {
      setError(null);

      // TODO: Validate amount (min $1, max $1000)
      // TODO: Call updateBetAmount API function
      // TODO: Update betSlip state with response

      console.log("TODO: Implement update bet amount", { betId, amount });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to update bet amount"
      );
    }
  };

  // TODO: TASK 6 - Implement place bets (bonus)
  const handlePlaceBets = async () => {
    try {
      setError(null);

      // TODO: Call placeBets API function
      // TODO: Clear bet slip
      // TODO: Show success message

      console.log("TODO: Implement place bets");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to place bets");
    }
  };

  if (loading) {
    return (
      <div className="app">
        <div className="loading">
          <div className="loading-spinner"></div>
          <h2>Loading games...</h2>
          <p>Please wait while we fetch the latest odds</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app">
        <div className="error">
          <h2>⚠️ Error Loading Data</h2>
          <p>{error}</p>
          <button onClick={() => window.location.reload()}>🔄 Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>🎰 Caesars Sportsbook - BetSlip Exercise</h1>
        <p>
          Complete the implementation tasks to build a working betting slip!
        </p>
        <div className="task-progress">
          <span className="task-indicator">
            📋 Tasks: Data Fetching → Calculations → Add Bets → Edit Amounts →
            Remove Bets
          </span>
        </div>
      </header>

      <main className="app-main">
        <section className="games-section">
          <div className="section-header">
            <h2>Available Games</h2>
            <div className="games-count">
              {games.length} game{games.length !== 1 ? "s" : ""} loaded
            </div>
          </div>

          <div className="games-grid">
            {games.length === 0 ? (
              <div className="no-games">
                <h3>🎯 TASK 1: Implement Data Fetching</h3>
                <p>No games loaded yet. Check the TODO in App.tsx useEffect!</p>
                <p>Expected: 5 games should appear here</p>
              </div>
            ) : (
              games.map((game) => (
                <GameCard key={game.id} game={game} onAddBet={handleAddBet} />
              ))
            )}
          </div>
        </section>

        <aside className="betslip-section">
          <BetSlipCard
            betSlip={betSlip}
            onRemoveBet={handleRemoveBet}
            onUpdateBetAmount={handleUpdateBetAmount}
            onPlaceBets={handlePlaceBets}
          />
        </aside>
      </main>

      <footer className="app-footer">
        <div className="interview-timer">
          ⏱️ Interview Time: 50 minutes | Focus on core functionality first!
        </div>
      </footer>
    </div>
  );
};

export default App;
