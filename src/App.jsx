import { useState, useEffect } from 'react'
import OccasionSelector from "./components/OccasionSelector";
import Dashboard from "./components/Dashboard";
import PeopleList from "./components/PeopleList";
import GiftList from "./components/GiftList";
import GiftListsPage from "./components/GiftListsPage";
import Budget from "./components/Budget";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import './App.css'

function App() {
  const [occasion, setOccasion] = useState(() => {
  return localStorage.getItem("giftPlannerOccasion") || "Christmas";
 });
 
 const [budget, setBudget] = useState(() => {
  const savedBudget = localStorage.getItem("giftPlannerBudget");
  return savedBudget !== null ? Number(savedBudget) : 0;
});

useEffect(() => {
  localStorage.setItem("giftPlannerBudget", String(budget));
}, [budget]);

 const [eventDates, setEventDates] = useState(() => {
  try {
    return JSON.parse(localStorage.getItem("giftPlannerEventDates")) || {};
  } catch {
    return {};
  }
});

const eventDate = eventDates[occasion] || "";

function setEventDate(date) {
  setEventDates((previous) => ({
    ...previous,
    [occasion]: date,
  }));
}

useEffect(() => {
  localStorage.setItem("giftPlannerEventDates", JSON.stringify(eventDates));
}, [eventDates]);

 const [currentPage, setCurrentPage] = useState("dashboard");

 const [plannerData, setPlannerData] = useState(() => {
  try {
    const saved = localStorage.getItem("giftPlannerByOccasion");

    if (saved) return JSON.parse(saved);

    // Preserve your existing saved lists under Christmas
    return {
      Christmas: {
        people: JSON.parse(localStorage.getItem("giftPlannerPeople") || "[]"),
        gifts: JSON.parse(localStorage.getItem("giftPlannerGifts") || "[]"),
      },
    };
  } catch {
    return {};
  }
});

const current = plannerData[occasion] || { people: [], gifts: [] };

const people = current.people;
const gifts = current.gifts;

function setPeople(updatedPeople) {
  setPlannerData((previous) => ({
    ...previous,
    [occasion]: {
      ...(previous[occasion] || { people: [], gifts: [] }),
      people: updatedPeople,
    },
  }));
}

function setGifts(updatedGifts) {
  setPlannerData((previous) => ({
    ...previous,
    [occasion]: {
      ...(previous[occasion] || { people: [], gifts: [] }),
      gifts: updatedGifts,
    },
  }));
}

 useEffect(() => {
  localStorage.setItem(
    "giftPlannerByOccasion",
    JSON.stringify(plannerData)
  );
}, [plannerData]);

useEffect(() => {
  localStorage.setItem("giftPlannerOccasion", occasion);
}, [occasion]);

  return (

      <section id="center">
        <div className="hero">
        
     <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} occasion = {occasion} eventDate={eventDate} />

{currentPage === "dashboard" ? (
  <Dashboard
    occasion={occasion}
    setOccasion={setOccasion}
    people={people}
    gifts={gifts}
  />
) : (
  <GiftListsPage
    people={people}
    setPeople={setPeople}
    gifts={gifts}
    setGifts={setGifts}
    budget={budget}
    setBudget ={setBudget}
    eventDate ={eventDate}
    setEventDate = {setEventDate}
  />
)}
    <Footer />
         
        </div>
         
        </section>

        
  );
}

export default App
