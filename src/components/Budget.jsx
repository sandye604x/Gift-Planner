import { useState } from "react";

function Budget({ budget, setBudget, gifts }) {
  const [isEditing, setIsEditing]= useState(false);
  const [draftBudget, setDraftBudget]= useState(String(budget));

  function saveBudget() {
    if(draftBudget.trim() === "") return;

    const amount = Number(draftBudget);

    if(!Number.isFinite(amount) || amount <0) return;
      setBudget(amount);
      setIsEditing(false);
  }

  function editBudget(){
    setDraftBudget(String(budget));
    setIsEditing(true);
  }

  const totalBudget = Number(budget) || 0;

  const amountSpent = gifts
    .filter((gift) => gift.purchased)
    .reduce((total, gift) => total + Number(gift.price || 0), 0);

  const remaining = totalBudget - amountSpent;

  return (
    <section className="budget">
      <h2>💰 Gift Budget</h2>

      <div className="mb-4">
        <label htmlFor="totalBudget" className="form-label">
          Set Your Budget (£)
        </label>
      
      <div className="settingBudget">
        <input
          type="number"
          id="totalBudget"
          className="form-control"
          min="0"
          step="0.01"
          value={isEditing ? draftBudget: budget}
          disabled={!isEditing}
          onChange={(event) => {
            setDraftBudget(event.target.value)
            }}
        />
         <div className="mt-2">
           {isEditing ? (
              <button
               type="button"
               className="btn btn-success btn-sm"
               onClick={saveBudget}
              >
              ✓ Save Budget
              </button>
            ) : (
        <button
        type="button"
        className="btn btn-outline-success btn-sm"
        onClick={editBudget}
      >
        ✎ Edit Budget
      </button>
    )}
  </div>
</div>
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