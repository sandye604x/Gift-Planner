import { useState } from "react";

function PeopleList({ people, setPeople }) {
  const [name, setName] = useState("");

  function addPerson(event) {
    event.preventDefault();

    if (name.trim() === "") return;

    const newPerson = {
      id: crypto.randomUUID(),
      name: name.trim(),
    };

    setPeople([...people, newPerson]);
    setName("");
  }

  function removePerson(id) {
    setPeople(people.filter((person) => person.id !== id));
  }

  return (
    <section className="people-list">
      <h2>My Gift List</h2>

      <form onSubmit={addPerson}>
        <input
          type="text"
          className="form-control"
          placeholder="Enter a name"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />

        <button type="submit" className="btn btn-success mt-2">
          Add Person
        </button>
      </form>

      <ul className="list-group mt-3">
        {people.map((person) => (
          <li
            key={person.id}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            {person.name}

            <button
              type="button"
              className="btn btn-outline-danger btn-sm"
              onClick={() => removePerson(person.id)}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default PeopleList;