import { useState } from "react";
import { useDispatchNotes } from "../context/NotesContext";

function AddNewNote() {
  const dispatch = useDispatchNotes();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    if (!title || !description) return null;
    e.preventDefault();
    const newNote = {
      title,
      description,
      id: Date.now(),
      completed: false,
      createdAt: new Date().toLocaleDateString(),
    };
    dispatch({ type: "addNewNote", payload: newNote });
    setTitle("");
    setDescription("");
  };

  return (
    <div className="add-new-note">
      <h2>Add New Note</h2>
      <form className="note-form" onSubmit={handleSubmit}>
        <input
          type="text"
          className="text-field"
          placeholder="Note Title"
          onChange={(e) => setTitle(e.target.value)}
          value={title}
        />
        <input
          type="text"
          className="text-field"
          placeholder="Note Description"
          onChange={(e) => setDescription(e.target.value)}
          value={description}
        />
        <button type="submit" className="btn btn--primary ">
          Add New Note
        </button>
      </form>
    </div>
  );
}

export default AddNewNote;
