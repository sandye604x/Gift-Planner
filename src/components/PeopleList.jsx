import { useState } from "react";

function PeopleList({ people, setPeople }) {
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editedName, setEditedName] = useState("");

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

  function startEditing(person) {
    setEditingId(person.id);
    setEditedName(person.name);
  }

  function saveEdit() {
    if (editedName.trim() === "") return;

    setPeople(
      people.map((person) => {
        if (person.id === editingId) {
          return { ...person, name: editedName.trim() };
        }
        return person;
      })
    );

    setEditingId(null);
    setEditedName("");
  }

  function cancelEdit() {
    setEditingId(null);
    setEditedName("");
  }

  return (
    <section className="people-list">
      <h2>👥 Add Recipients</h2>

      <form onSubmit={addPerson}>
        <input
          type="text"
          className="form-control"
          placeholder="Enter a name"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />

        <button type="submit" className="btn btn-success mt-2">
          + Add Recipient
        </button>
      </form>

      <ul className="list-group mt-3">
        {people.map((person) => (
          <li
            key={person.id}
            className="list-group-item d-flex justify-content-between align-items-center gap-2"
          >
            {editingId === person.id ? (
              <>
                <input
                  type="text"
                  className="form-control"
                  value={editedName}
                  onChange={(event) => setEditedName(event.target.value)}
                  aria-label="Edit recipient name"
                />

                <div className="d-flex gap-2">
                  <button
                    type="button"
                    className="btn btn-success btn-sm"
                    onClick={saveEdit}
                    disabled={!editedName.trim()}
                  >
                    Save
                  </button>

                  <button
                    type="button"
                    className="btn btn-outline-secondary btn-sm"
                    onClick={cancelEdit}
                  >
                    Cancel
                  </button>
                </div>
              </>
            ) : (
              <>
                <span>{person.name}</span>

                <div className="d-flex gap-2">
                  <button
                    type="button"
                    className="btn btn-outline-success btn-sm"
                    onClick={() => startEditing(person)}
                  >
                    ✎ Edit
                  </button>

                  <button
                    type="button"
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => removePerson(person.id)}
                  >
                    ✕ Remove
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default PeopleList;