# BetSlip Interview Exercise - 50 Minutes

## Overview

Welcome to the Caesars Sportsbook BetSlip Interview Exercise!

This is a **timed 50-minute exercise** with incrementally challenging tasks. You'll implement key features of a sports betting application step by step.

## ⏱️ **Time Structure (50 minutes total)**

### **Phase 1: Core Setup (10 minutes)**

- Get the app running
- Implement basic data fetching
- Display games list

### **Phase 2: Betting Logic (15 minutes)**

- Implement odds calculations
- Add bets to slip
- Basic validation

### **Phase 3: Bet Management (15 minutes)**

- Edit bet amounts
- Remove bets
- Calculate payouts

### **Phase 4: Advanced Features (10 minutes)**

- Error handling
- Loading states
- Polish & testing

## Getting Started

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start the mock API server:**

   ```bash
   npm run api
   ```

3. **In another terminal, start the React app:**

   ```bash
   npm start
   ```

4. **Open browser:** http://localhost:3000

## 🎯 **Implementation Tasks**

### **Task 1: Data Fetching (Priority: HIGH - 10 mins)**

**What's Missing:**

- Games are not loading from the API
- Static "No games available" message shows

**Your Mission:**

1. Complete the `fetchGames()` function in `src/services/api.ts`
2. Implement the `useEffect` in `App.tsx` to load games on mount
3. Verify 5 games display with correct team names and odds

**Success Criteria:**

- [ ] Games list shows 5 real games
- [ ] Team names display correctly
- [ ] Odds show for both home/away teams
- [ ] No console errors

**Files to Edit:**

- `src/services/api.ts` (fetchGames function)
- `src/App.tsx` (useEffect data fetching)

---

### **Task 2: Odds Calculation (Priority: HIGH - 10 mins)**

**What's Missing:**

- Betting utility functions return dummy values
- Odds display incorrectly
- Payout calculations are wrong

**Your Mission:**

1. Implement `americanToDecimal()` in `src/utils/betting.ts`
2. Implement `calculatePayout()` function
3. Implement `formatOdds()` to display +/- correctly
4. Test with different odds values

**Success Criteria:**

- [ ] Negative odds (-120) convert to 1.83 decimal
- [ ] Positive odds (+110) convert to 2.10 decimal
- [ ] Odds display with proper +/- formatting
- [ ] Payout calculations are accurate

**Math Reference:**

```javascript
// Negative odds: (100 / Math.abs(odds)) + 1
// Positive odds: (odds / 100) + 1
// Payout: amount * decimalOdds
```

---

### **Task 3: Add Bets Functionality (Priority: HIGH - 10 mins)**

**What's Missing:**

- "Bet" buttons don't work
- No bets can be added to slip
- Bet slip remains empty

**Your Mission:**

1. Complete `addBet()` function in `src/services/api.ts`
2. Implement `handleAddBet()` in `App.tsx`
3. Update bet slip state when bets are added
4. Prevent duplicate bets on same game

**Success Criteria:**

- [ ] Clicking "Bet" adds bet to slip
- [ ] Bet slip shows added bets
- [ ] Cannot add duplicate bets for same game
- [ ] Default bet amount is $10

**API Endpoint:** `PUT http://localhost:3001/betslip`

---

### **Task 4: Bet Amount Editing (Priority: MEDIUM - 8 mins)**

**What's Missing:**

- Cannot edit bet amounts
- Amounts are stuck at default values
- No input validation

**Your Mission:**

1. Complete `updateBetAmount()` in `src/services/api.ts`
2. Implement amount editing in `BetSlipCard` component
3. Add validation for min ($1) and max ($1000) amounts
4. Update total payout when amounts change

**Success Criteria:**

- [ ] Can click and edit bet amounts
- [ ] Validation prevents amounts < $1 or > $1000
- [ ] Total payout updates automatically
- [ ] Invalid amounts show error messages

---

### **Task 5: Remove Bets (Priority: MEDIUM - 7 mins)**

**What's Missing:**

- Cannot remove bets from slip
- "Remove" buttons don't work
- Stuck with bets once added

**Your Mission:**

1. Complete `removeBet()` function in `src/services/api.ts`
2. Implement remove functionality in components
3. Update totals when bets are removed
4. Handle empty bet slip state

**Success Criteria:**

- [ ] Remove buttons work correctly
- [ ] Bet slip updates when bets removed
- [ ] Total payout recalculates
- [ ] Empty state shows when no bets

---

### **Task 6: Error Handling & Polish (Priority: LOW - 5 mins)**

**What's Missing:**

- No loading states during API calls
- Poor error handling
- No user feedback

**Your Mission:**

1. Add loading spinners during API operations
2. Display meaningful error messages
3. Handle network failures gracefully
4. Improve user experience

**Success Criteria:**

- [ ] Loading indicators during API calls
- [ ] Error messages for failed operations
- [ ] Graceful handling of network issues
- [ ] User-friendly feedback

## 📊 **Evaluation Rubric**

### **Must-Have (70% of score):**

- ✅ Games load and display correctly
- ✅ Bet calculations work accurately
- ✅ Can add bets to slip
- ✅ Basic functionality complete

### **Nice-to-Have (20% of score):**

- ✅ Bet amount editing works
- ✅ Can remove bets
- ✅ Proper validation

### **Bonus Points (10% of score):**

- ✅ Error handling implemented
- ✅ Loading states
- ✅ Code quality and structure
- ✅ Edge case handling

## 🚀 **Quick Start Checklist**

```bash
# 1. Verify setup
npm install
npm run api        # Should show JSON server running
npm start          # Should open browser

# 2. First task - check API endpoint
curl http://localhost:3001/games  # Should return 5 games

# 3. Open developer tools to debug
F12 -> Console tab for errors
Network tab for API calls
```

## 💡 **Hints & Tips**

### **Common Gotchas:**

- Remember to handle async/await properly
- Parse JSON responses from fetch calls
- Check for HTTP error status codes
- Update React state after API calls

### **Debugging:**

- Use `console.log()` liberally
- Check browser DevTools Network tab
- Verify API responses manually
- Test edge cases (empty data, network fails)

### **Code Quality:**

- Keep functions small and focused
- Use TypeScript types properly
- Handle errors gracefully
- Write readable variable names

## 🆘 **Need Help?**

**Stuck on Task 1?** Check that `npm run api` is working and returns data

**Calculations wrong?** Double-check the math formulas in betting.ts

**API calls failing?** Verify the endpoint URLs and request methods

**React not updating?** Make sure you're calling setState after API responses

## 🎉 **Completion Goals**

**Minimum Viable (35 minutes):** Tasks 1-3 complete
**Full Implementation (45 minutes):** Tasks 1-5 complete  
**Exceptional (50 minutes):** All tasks + bonus features

Good luck! 🍀
