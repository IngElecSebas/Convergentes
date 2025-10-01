import { useForm } from "react-hook-form";
import { useNotes } from "../context/NotesContext";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";

function NotesFormPage() {
  const { register, handleSubmit, setValue, formState: { errors } } = useForm();
  const { createNotes, getNote, updateNote } = useNotes();
  const navigate = useNavigate();
  const params = useParams();

  useEffect(() => {
    async function loadNote() {
      if (params.id) {
        const note = await getNote(params.id);
        setValue("title", note.title);
        setValue("description", note.description);
      }
    }
    loadNote();
  }, []);

  const onSubmit = handleSubmit((data) => {
    if (params.id) {
      updateNote(params.id, data);
    } else {
      createNotes(data);
    }
    navigate("/notes");
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            {params.id ? "Editar Nota" : "Crear Nueva Nota"}
          </h1>
          <p className="text-lg text-gray-600">
            {params.id ? "Modifica los detalles de tu nota" : "Comparte tus ideas y pensamientos"}
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <form onSubmit={onSubmit} className="space-y-6">
            
            {/* Title Field */}
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                Título de la Nota *
              </label>
              <input
                type="text"
                id="title"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 text-gray-800"
                placeholder="Escribe un título descriptivo"
                {...register("title", { 
                  required: "El título es requerido",
                  minLength: {
                    value: 3,
                    message: "Mínimo 3 caracteres"
                  }
                })}
                autoFocus
              />
              {errors.title && (
                <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
              )}
            </div>

            {/* Description Field */}
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                Descripción *
              </label>
              <textarea
                id="description"
                rows="6"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 text-gray-800 resize-none"
                placeholder="Describe tu idea, tarea o pensamiento..."
                {...register("description", { 
                  required: "La descripción es requerida",
                  minLength: {
                    value: 10,
                    message: "Mínimo 10 caracteres"
                  }
                })}
              ></textarea>
              {errors.description && (
                <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                type="submit"
                className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-3 px-6 rounded-lg shadow-md hover:shadow-lg transition duration-300 transform hover:scale-105"
              >
                {params.id ? "💾 Guardar Cambios" : "📝 Crear Nota"}
              </button>
              
              <button
                type="button"
                onClick={() => navigate("/notes")}
                className="flex-1 border-2 border-gray-300 text-gray-600 hover:bg-gray-100 font-bold py-3 px-6 rounded-lg transition duration-300"
              >
                ↩️ Cancelar
              </button>
            </div>

            {/* Help Text */}
            <div className="text-center text-sm text-gray-500 pt-4">
              <p>* Campos obligatorios</p>
              {params.id ? (
                <p>Editando nota existente</p>
              ) : (
                <p>Creando una nueva nota</p>
              )}
            </div>

          </form>
        </div>

        {/* Tips Section */}
        {!params.id && (
          <div className="mt-8 bg-blue-50 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-blue-800 mb-3">
              💡 Consejos para notas efectivas
            </h3>
            <ul className="text-sm text-blue-600 space-y-1">
              <li>• Sé claro y conciso en el título</li>
              <li>• Usa la descripción para detalles importantes</li>
              <li>• Puedes usar emojis para hacerlo más visual 🎯</li>
              <li>• Revisa la ortografía antes de guardar</li>
            </ul>
          </div>
        )}

      </div>
    </div>
  );
}

export default NotesFormPage;
