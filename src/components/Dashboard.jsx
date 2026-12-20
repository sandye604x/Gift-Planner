import heroImage from "../assets/Designer.png";
import OccasionSelector from "./OccasionSelector";

function Dashboard({ occasion, setOccasion, people, gifts }) {
  const totalPeople = people.length;
  const totalGifts = gifts.length;
  const purchased = gifts.filter((gift) => gift.purchased).length;
  const remaining = totalGifts - purchased;

  const progress = totalGifts
    ? Math.round((purchased / totalGifts) * 100)
    : 0;

  const heading =
    occasion === "Other"
      ? "Your Gift Planner"
      : `Your ${occasion} Gift Planner`;
  const recipientSummary = people.map((person) => {
  const personGifts = gifts.filter(
    (gift) => gift.recipientId === person.id
  );

  const estimatedTotal = personGifts.reduce(
    (total, gift) => total + Number(gift.price || 0),
    0
  );

  const purchasedGifts = personGifts.filter(
    (gift) => gift.purchased
  );

  const amountSpent = purchasedGifts.reduce(
    (total, gift) => total + Number(gift.price || 0),
    0
  );

  return {
    ...person,
    totalGifts: personGifts.length,
    estimatedTotal,
    amountSpent,
    purchased: purchasedGifts.length,
  };
});

  return (
    <section className="dashboard">
      <div className="dashboard-heading">
        <div>
          <span className="dashboard-eyebrow">
            PLAN WITH HEART · CELEBRATE WITH JOY
          </span>

          <h1>{heading}</h1>

          <p>
            Your gifts, lists and special moments,
            beautifully organised in one place.
          </p>
        </div>
      </div>

    <OccasionSelector occasion = {occasion} setOccasion={setOccasion} />

      <div className="dashboard-hero">
        <img
          src={heroImage}
          alt="Beautifully wrapped gifts and flowers"
        />

        <span className="occasion-badge">
          {occasion}
        </span>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <span>People to Celebrate</span>
          <h2>{totalPeople}</h2>
          <p>On your gift list</p>
        </div>

        <div className="stat-card">
          <span>Gifts Planned</span>
          <h2>{totalGifts}</h2>
          <p>Thoughtful surprises</p>
        </div>

        <div className="stat-card">
          <span>Gifts Purchased</span>
          <h2>{purchased}</h2>
          <p>Ready to celebrate</p>
        </div>

        <div className="stat-card">
          <span>Still to Buy</span>
          <h2>{remaining}</h2>
          <p>Gifts remaining</p>
        </div>
      </div>

      <div className="progress-card">
        <div className="progress-heading">
          <div>
            <h2>Gift Progress</h2>
            <p>A little closer to celebrating!</p>
          </div>

          <strong>{progress}%</strong>
        </div>

        <div className="progress">
          <div
            className="progress-bar"
            style={{ width: `${progress}%` }}
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin="0"
            aria-valuemax="100"
          />
        </div>
      </div>

     <section className="recipient-overview">
  <h2>Gift List Overview</h2>

  <div className="table-responsive">
    <table className="recipient-table">
      <thead>
        <tr>
          <th>Recipient</th>
          <th>Gifts</th>
          <th>Estimated Total</th>
          <th>Spent</th>
          <th>Purchased</th>
        </tr>
      </thead>

      <tbody>
        {recipientSummary.map((person) => (
          <tr key={person.id}>
            <td>{person.name}</td>
            <td>{person.totalGifts}</td>
            <td>£{person.estimatedTotal.toFixed(2)}</td>
            <td>£{person.amountSpent.toFixed(2)}</td>
            <td>
              {person.purchased} of {person.totalGifts}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</section>

</section>
  );
}

export default Dashboard;