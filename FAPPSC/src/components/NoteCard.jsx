import { useNotes } from "../context/NotesContext";
import { Link } from "react-router-dom";

function NoteCard({ note }) {
  const { deleteNote, updateNote } = useNotes();

  // Función para toggle completado/pendiente
  const handleToggleComplete = async () => {
    await updateNote(note._id, {
      ...note,                    // Mantiene todos los datos
      completed: !note.completed  // Cambia el estado
    });
  };

  // Función para eliminar nota
  const handleDelete = () => {
    if (window.confirm("¿Estás seguro de que quieres eliminar esta nota?")) {
      deleteNote(note._id);
    }
  };

  return (
    <div className={`bg-white rounded-xl shadow-lg p-6 border-l-4 ${
      note.completed 
        ? 'border-green-500 bg-green-50' 
        : 'border-blue-500'
    } relative transition duration-300 hover:shadow-xl`}>
      
      {/* Badge de estado */}
      <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold ${
        note.completed
          ? 'bg-green-100 text-green-800'
          : 'bg-blue-100 text-blue-800'
      }`}>
        {note.completed ? '✅ Completada' : '⏳ Pendiente'}
      </div>

      {/* Header con título y botones de acción */}
      <header className="flex justify-between items-start mb-4 pr-8">
        <h1 className={`text-xl font-bold ${
          note.completed ? 'text-green-800 line-through' : 'text-gray-800'
        }`}>
          {note.title}
        </h1>
      </header>

      {/* Descripción de la nota */}
      <p className={`text-gray-600 mb-4 ${
        note.completed ? 'line-through' : ''
      }`}>
        {note.description}
      </p>

      {/* Footer con fecha y botones de acción */}
      <div className="flex justify-between items-center pt-4 border-t border-gray-200">
        <span className="text-sm text-gray-500">
          {new Date(note.createdAt || note.date).toLocaleDateString()}
        </span>
        
        <div className="flex space-x-2">
          {/* Botón Completar/Pendiente */}
          <button
            onClick={handleToggleComplete}
            className={`px-3 py-1 rounded-lg text-sm font-semibold transition duration-200 ${
              note.completed
                ? 'bg-orange-500 hover:bg-orange-600 text-white'
                : 'bg-green-500 hover:bg-green-600 text-white'
            }`}
            title={note.completed ? "Marcar como pendiente" : "Marcar como completada"}
          >
            {note.completed ? '↩️ Pendiente' : '✅ Completar'}
          </button>

          {/* Botón Editar */}
          <Link 
            to={`/notes/${note._id}`}
            className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg text-sm font-semibold transition duration-200"
          >
            ✏️ Editar
          </Link>

          {/* Botón Eliminar */}
          <button
            onClick={handleDelete}
            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-sm font-semibold transition duration-200"
          >
            🗑️ Eliminar
          </button>
        </div>
      </div>
    </div>
  );
}

export default NoteCard;
