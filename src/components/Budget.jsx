function Budget({ budget, setBudget, gifts }) {
  const totalBudget = Number(budget) || 0;

  const amountSpent = gifts
    .filter((gift) => gift.purchased)
    .reduce((total, gift) => total + Number(gift.price || 0), 0);

  const remaining = totalBudget - amountSpent;

  return (
    <section className="budget">
      <h2>Your Gift Budget</h2>

      <div className="mb-4">
        <label htmlFor="totalBudget" className="form-label">
          Set Your Budget (£)
        </label>

        <input
          type="number"
          id="totalBudget"
          className="form-control"
          min="0"
          step="0.01"
          value={budget}
          onChange={(event) => {
            const value = event.target.value;
            setBudget(value === "" ? "" : Math.max(0, Number(value)));
          }}
        />
      </div>

      <div className="budget-cards">
        <div className="budget-summary-card">
          <span>Total Budget</span>
          <h3>£{totalBudget.toFixed(2)}</h3>
        </div>

        <div className="budget-summary-card">
          <span>Amount Spent</span>
          <h3>£{amountSpent.toFixed(2)}</h3>
        </div>

        <div className="budget-summary-card">
          <span>Remaining Budget</span>
          <h3>£{remaining.toFixed(2)}</h3>
        </div>
      </div>
    </section>
  );
}

export default Budget;