function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header Hero Section */}
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-5xl font-bold text-gray-800 mb-6">
          Bienvenido a Note<span className="text-blue-600">App</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          La aplicación perfecta para organizar tus ideas, tareas y notas importantes de manera eficiente y segura.
        </p>
        
        {/* Call-to-Action Buttons */}
        <div className="flex justify-center gap-4 mb-12">
          <button 
            onClick={() => window.location.href = '/register'}
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-3 px-8 rounded-lg shadow-md transition duration-300 transform hover:scale-105"
          >
            Comenzar Ahora
          </button>
          <button 
            onClick={() => window.location.href = '/login'}
            className="border-2 border-blue-500 text-blue-600 hover:bg-blue-500 hover:text-white font-bold py-3 px-8 rounded-lg transition duration-300"
          >
            Iniciar Sesión
          </button>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <div className="text-blue-500 text-3xl mb-4">📝</div>
            <h3 className="text-xl font-semibold mb-2">Crear Notas</h3>
            <p className="text-gray-600">Crea y organiza tus notas de forma ilimitada</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <div className="text-green-500 text-3xl mb-4">🔒</div>
            <h3 className="text-xl font-semibold mb-2">Seguridad</h3>
            <p className="text-gray-600">Tus notas están protegidas y son privadas</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <div className="text-purple-500 text-3xl mb-4">📱</div>
            <h3 className="text-xl font-semibold mb-2">Responsive</h3>
            <p className="text-gray-600">Accede desde cualquier dispositivo</p>
          </div>
        </div>

        {/* Footer */}
        <div className="text-gray-500">
          <p>© 2024 NoteApp - Organiza tu mente, transforma tu productividad</p>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
