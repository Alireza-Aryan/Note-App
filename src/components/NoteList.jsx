import { useDispatchNotes, useNotes } from "../context/NotesContext";

function NoteList({ sortBy }) {
  const notes = useNotes();
  let sortedNotes = notes;
  if (sortBy === "earliest")
    sortedNotes = [...notes].sort((a, b) => a.id - b.id);

  if (sortBy === "latest") sortedNotes = [...notes].sort((a, b) => b.id - a.id);

  if (sortBy === "completed")
    sortedNotes = [...notes].sort(
      (a, b) => Number(a.completed) - Number(b.completed),
    );
  return (
    <div className="note-list">
      {sortedNotes.map((note) => (
        <NoteItem key={note.id} note={note} />
      ))}
    </div>
  );
}

function NoteItem({ note }) {
  const dispatch = useDispatchNotes();
  const option = {
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  return (
    <div className={`note-item ${note.completed ? "completed" : ""}`}>
      <div className="note-item__header">
        <div>
          <p className="title">{note.title}</p>
          <p className="desc">{note.description}</p>
        </div>
        <div className="actions">
          <button
            onClick={() => dispatch({ type: "deleteNote", payload: note.id })}
          >
            ❌
          </button>
          <input
            type="checkbox"
            checked={note.completed}
            onChange={() =>
              dispatch({ type: "completedNote", payload: note.id })
            }
          />
        </div>
      </div>
      <div className="note-item__footer">
        {new Date(note.createdAt).toLocaleDateString("en-US", option)}
      </div>
    </div>
  );
}

export default NoteList;
