import { useEffect } from "react";
import { useNotes } from "../context/NotesContext";
import NoteCard from "../components/NoteCard";

export function NotesPage() {
  const { notes, getNotes } = useNotes();
  
  useEffect(() => {
    getNotes(); // ✅ Se ejecuta al cargar la página
  }, []);

  useEffect(() => {
    console.log("Notas actualizadas:", notes);
  }, [notes]); // ✅ Se ejecuta cuando `notes` cambia

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Mis Notas
          </h1>
          <p className="text-lg text-gray-600">
            Gestiona y organiza todas tus ideas en un solo lugar
          </p>
        </div>

        {/* Notes Grid */}
        {notes.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📝</div>
            <h2 className="text-2xl font-semibold text-gray-700 mb-2">
              No hay notas aún
            </h2>
            <p className="text-gray-500 mb-6">
              ¡Crea tu primera nota para comenzar!
            </p>
            <button
              onClick={() => window.location.href = '/add-note'}
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-3 px-6 rounded-lg shadow-md transition duration-300"
            >
              Crear Primera Nota
            </button>
          </div>
        ) : (
          <>
            {/* Stats */}
            <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">{notes.length}</div>
                  <div className="text-sm text-blue-800">Notas totales</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">
                    {notes.filter(note => !note.completed).length}
                  </div>
                  <div className="text-sm text-green-800">Pendientes</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">
                    {notes.filter(note => note.completed).length}
                  </div>
                  <div className="text-sm text-purple-800">Completadas</div>
                </div>
              </div>
            </div>

            {/* Notes Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {notes.map((note) => (
                <NoteCard note={note} key={note._id} />
              ))}
            </div>

            {/* Floating Action Button */}
            <button
              onClick={() => window.location.href = '/add-note'}
              className="fixed bottom-8 right-8 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white w-16 h-16 rounded-full shadow-2xl flex items-center justify-center text-2xl transition duration-300 transform hover:scale-110"
            >
              +
            </button>
          </>
        )}
      </div>
    </div>
  );
}
