import PeopleList from "./PeopleList";
import GiftList from "./GiftList";
import Budget from "./Budget";

function GiftListsPage({ people, setPeople, gifts, setGifts, budget, setBudget, eventDate, setEventDate }) {
  return (
    <section className="gift-lists-page">
      <h1>My Gift Lists</h1>

      <p>
        Thoughtful gifts, beautifully organised.
      </p>

      <div className="event-date-section">
  <label htmlFor="eventDate ">Date of Celebration</label>
  <input
    type="date"
    id="eventDate"
    className="form-control"
    value={eventDate}
    onChange={(event) => setEventDate(event.target.value)}
  />
</div>

       <div className="recipients-section">
        <PeopleList
          people={people}
          setPeople={setPeople}
       />
     </div>

     <div className="gifts-section">
       <GiftList
         people={people}
         gifts={gifts}
         setGifts={setGifts}
      />
    </div>

       <Budget
        budget={budget}
        setBudget={setBudget}
        gifts = {gifts}
      />
    
    </section>
  );
}

export default GiftListsPage;