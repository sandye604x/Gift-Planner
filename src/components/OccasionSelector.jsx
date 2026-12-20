import  { useState } from "react";

function OccasionSelector ({occasion, setOccasion}) {
 const occasions = [
    "Christmas",
    "Birthday",
    "Anniversary",
    "Wedding",
    "Baby Shower",
    "Other",
  ];

  return (
    <div className="occasion-selector">
      <label htmlFor="occasion">Choose an occasion</label>

      <select
        id="occasion"
        className="form-select"
        value={occasion}
        onChange={(event) => setOccasion(event.target.value)}
      >
        {occasions.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </div>
  );
}

export default OccasionSelector;