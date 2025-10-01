import { useAuth } from "../context/AuthContext";
import { useNotes } from "../context/NotesContext";
import { useEffect } from "react";

function ProfilePage() {
  const { user, logout } = useAuth();
  const { notes, getNotes } = useNotes();

  useEffect(() => {
    getNotes();
  }, []);

  const completedNotes = notes.filter(note => note.completed).length;
  const pendingNotes = notes.filter(note => !note.completed).length;
  const totalNotes = notes.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Mi Perfil
          </h1>
          <p className="text-lg text-gray-600">
            Gestiona tu cuenta y revisa tus estadísticas
          </p>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            
            {/* Avatar Section */}
            <div className="flex-shrink-0">
              <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-3xl font-bold">
                {user?.username?.charAt(0)?.toUpperCase() || 'U'}
              </div>
            </div>

            {/* User Info */}
            <div className="flex-grow text-center md:text-left">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                {user?.username || 'Usuario'}
              </h2>
              <p className="text-gray-600 mb-4">
                {user?.email || 'usuario@email.com'}
              </p>
              <p className="text-sm text-gray-500">
                Miembro desde: {new Date(user?.createdAt).toLocaleDateString() || 'Fecha no disponible'}
              </p>
            </div>

            {/* Logout Button */}
            <div className="flex-shrink-0">
              <button
                onClick={logout}
                className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-6 rounded-lg transition duration-300 transform hover:scale-105"
              >
                Cerrar Sesión
              </button>
            </div>
          </div>
        </div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          
          {/* Total Notes Card */}
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">
              {totalNotes}
            </div>
            <div className="text-sm text-gray-600 uppercase tracking-wider">
              Notas Totales
            </div>
            <div className="mt-4 text-2xl">📋</div>
          </div>

          {/* Completed Notes Card */}
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">
              {completedNotes}
            </div>
            <div className="text-sm text-gray-600 uppercase tracking-wider">
              Completadas
            </div>
            <div className="mt-4 text-2xl">✅</div>
          </div>

          {/* Pending Notes Card */}
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-orange-600 mb-2">
              {pendingNotes}
            </div>
            <div className="text-sm text-gray-600 uppercase tracking-wider">
              Pendientes
            </div>
            <div className="mt-4 text-2xl">⏳</div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-6">
            Acciones Rápidas
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              onClick={() => window.location.href = '/notes'}
              className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg transition duration-300 flex items-center justify-center"
            >
              <span className="mr-2">📝</span>
              Ver Todas las Notas
            </button>

            <button
              onClick={() => window.location.href = '/add-note'}
              className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-lg transition duration-300 flex items-center justify-center"
            >
              <span className="mr-2">➕</span>
              Crear Nueva Nota
            </button>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-8 text-center text-gray-500 text-sm">
          <p>ID de usuario: {user?._id || 'No disponible'}</p>
        </div>

      </div>
    </div>
  );
}

export default ProfilePage;
