/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useReducer } from "react";

const NotesContext = createContext(null);
const NoteDispatchContext = createContext(null);

function notesReducer(state, { type, payload }) {
  switch (type) {
    case "addNewNote": {
      return [...state, payload];
    }
    case "deleteNote": {
      return state.filter((note) => note.id !== payload);
    }
    case "completedNote": {
      return state.map((note) =>
        note.id === payload ? { ...note, completed: !note.completed } : note,
      );
    }
    default:
      throw new Error("unknown action");
  }
}

export function NotesProvider({ children }) {
  const [notes, dispatch] = useReducer(notesReducer, []);
  return (
    <NoteDispatchContext value={dispatch}>
      <NotesContext.Provider value={notes}>{children}</NotesContext.Provider>
    </NoteDispatchContext>
  );
}

export function useNotes() {
  return useContext(NotesContext);
}

export function useDispatchNotes() {
  return useContext(NoteDispatchContext);
}
