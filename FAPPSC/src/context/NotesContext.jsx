import { createContext, useContext, useState } from "react";
import {
  createNotesRequest,
  getNotesRequest,
  deleteNotesRequest,
  getNoteRequest,
  updateNotesRequest,
} from "../api/notes";

const NoteContext = createContext();

export const useNotes = () => {
  const context = useContext(NoteContext);
  if (!context) {
    throw new Error("useNotes must be used within a NotesProvider");
  }
  return context;
};

export function NoteProvider({ children }) {
  const [notes, setNotes] = useState([]);
  const [param, setParam] = useState(null);

  const getNotes = async () => {
    try {
      const res = await getNotesRequest();
      console.log("Antes de setNotes: ", notes);
      console.log("Datos recibidos: ", res.data);
      setNotes(res.data);
    } catch (error) {
      console.error("Error al obtener notas:", error);
    }
  };

  const createNotes = async (note) => {
    try {
      const res = await createNotesRequest(note);
      console.log(res.data);
      // ✅ ACTUALIZAR ESTADO LOCAL - NUEVA NOTA
      setNotes(prevNotes => [...prevNotes, res.data]);
      return res.data;
    } catch (error) {
      console.log(error);
      throw error; // Propagar el error para manejo en componentes
    }
  };

  const deleteNote = async (id) => {
    try {
      const res = await deleteNotesRequest(id);
      if (res.status == 204) {
        // ✅ ACTUALIZAR ESTADO LOCAL - ELIMINAR NOTA
        setNotes(prevNotes => prevNotes.filter((note) => note._id != id));
      }
    } catch (error) {
      console.log(error);
      throw error;
    }
  };

  const getNote = async (id) => {
    try {
      const res = await getNoteRequest(id);
      return res.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  const updateNote = async (id, note) => {
    try {
      const res = await updateNotesRequest(id, note);
      console.log(res);
      // ✅ ACTUALIZAR ESTADO LOCAL - ACTUALIZAR NOTA
      setNotes(prevNotes => 
        prevNotes.map(noteItem => 
          noteItem._id === id ? { ...noteItem, ...res.data } : noteItem
        )
      );
      return res.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  return (
    <NoteContext.Provider
      value={{
        notes,
        getNotes,
        createNotes,
        deleteNote,
        getNote,
        updateNote,
      }}
    >
      {children}
    </NoteContext.Provider>
  );
}
