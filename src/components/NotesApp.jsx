import { useState, useEffect } from 'react';
import { signOut } from 'firebase/auth';
import { collection, addDoc, query, where, getDocs, updateDoc, deleteDoc, doc, orderBy } from 'firebase/firestore';
import { auth, db } from '../firebase';

const NotesApp = ({ user }) => {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [selectedNote, setSelectedNote] = useState(null);

  useEffect(() => {
    loadNotes();
  }, [user]);

  const loadNotes = async () => {
    if (!user) return;
    
    try {
      const q = query(
        collection(db, 'notas'), 
        where('userId', '==', user.uid),
        orderBy('createdAt', 'desc')
      );
      const snapshot = await getDocs(q);
      const notesData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setNotes(notesData);
    } catch (error) {
      console.error('Error cargando notas:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    
    setLoading(true);
    
    try {
      if (editingId) {
        // Actualizar nota existente
        await updateDoc(doc(db, 'notas', editingId), {
          title: title.trim(),
          content: content.trim(),
          updatedAt: new Date()
        });
        setEditingId(null);
      } else {
        // Crear nueva nota
        await addDoc(collection(db, 'notas'), {
          title: title.trim(),
          content: content.trim(),
          userId: user.uid,
          createdAt: new Date(),
          updatedAt: new Date()
        });
      }
      
      setTitle('');
      setContent('');
      setShowForm(false);
      setSelectedNote(null);
      loadNotes();
    } catch (error) {
      alert('Error al guardar la nota: ' + error.message);
    }
    
    setLoading(false);
  };

  const handleEdit = (note) => {
    setTitle(note.title);
    setContent(note.content);
    setEditingId(note.id);
    setShowForm(true);
    setSelectedNote(null);
  };

  const handleNewNote = () => {
    setTitle('');
    setContent('');
    setEditingId(null);
    setShowForm(true);
    setSelectedNote(null);
  };

  const handleViewNote = (note) => {
    setSelectedNote(note);
    setShowForm(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Estás seguro de eliminar esta nota?')) return;
    
    try {
      await deleteDoc(doc(db, 'notas', id));
      
      // Si la nota eliminada es la que está seleccionada, limpiar la selección
      if (selectedNote && selectedNote.id === id) {
        setSelectedNote(null);
      }
      
      loadNotes();
    } catch (error) {
      alert('Error al eliminar la nota: ' + error.message);
    }
  };

  const cancelEdit = () => {
    setTitle('');
    setContent('');
    setEditingId(null);
    setShowForm(false);
    setSelectedNote(null);
  };

  const handleLogout = () => {
    signOut(auth);
  };

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-orange-400 to-yellow-400 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">📝</span>
              </div>
              <h1 className="text-3xl font-bold text-white">Mis Notas</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-300 text-sm">Hola, {user.email}</span>
              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 shadow-md"
              >
                Cerrar sesión
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Panel izquierdo - Lista de notas */}
          <div className="lg:col-span-1">
            <div className="bg-gray-800 rounded-xl shadow-xl border border-gray-700">
              <div className="px-6 py-4 border-b border-gray-700 flex justify-between items-center">
                <h3 className="text-lg font-semibold text-white">
                  Tus notas ({notes.length})
                </h3>
                <button
                  onClick={handleNewNote}
                  className="bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105"
                >
                  + Nueva nota
                </button>
              </div>
              
              <div className="max-h-96 overflow-y-auto">
                {notes.length === 0 ? (
                  <div className="text-center py-12 px-6">
                    <div className="w-16 h-16 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl">📝</span>
                    </div>
                    <p className="text-gray-400 mb-4">No tienes notas aún</p>
                    <button
                      onClick={handleNewNote}
                      className="text-orange-400 hover:text-orange-300 font-medium"
                    >
                      ¡Crea tu primera nota!
                    </button>
                  </div>
                ) : (
                  <div className="divide-y divide-gray-700">
                    {notes.map((note) => (
                      <div
                        key={note.id}
                        onClick={() => handleViewNote(note)}
                        className={`px-6 py-4 cursor-pointer transition-colors duration-200 hover:bg-gray-700 ${
                          selectedNote?.id === note.id ? 'bg-gray-700 border-r-4 border-orange-500' : ''
                        }`}
                      >
                        <h4 className="text-white font-medium truncate mb-1">
                          {note.title}
                        </h4>
                        <p className="text-gray-400 text-sm line-clamp-2 mb-2">
                          {note.content}
                        </p>
                        <p className="text-gray-500 text-xs">
                          {note.createdAt?.toDate().toLocaleDateString()}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Panel derecho - Formulario o vista de nota */}
          <div className="lg:col-span-2">
            {showForm ? (
              /* Formulario */
              <div className="bg-gray-800 rounded-xl shadow-xl border border-gray-700">
                <div className="px-6 py-4 border-b border-gray-700 flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-white">
                    {editingId ? 'Editar nota' : 'Nueva nota'}
                  </h3>
                  <button
                    onClick={cancelEdit}
                    className="text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    ✕
                  </button>
                </div>
                <div className="p-6">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Título
                      </label>
                      <input
                        type="text"
                        placeholder="Escribe el título de tu nota..."
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="block w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Contenido
                      </label>
                      <textarea
                        placeholder="Escribe el contenido de tu nota..."
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        rows={8}
                        className="block w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 resize-none"
                        required
                      />
                    </div>
                    <div className="flex space-x-3">
                      <button
                        type="submit"
                        disabled={loading}
                        className="flex-1 bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-white py-3 px-6 rounded-lg font-medium transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105 disabled:opacity-50 disabled:transform-none"
                      >
                        {loading ? (
                          <div className="flex items-center justify-center">
                            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                            Guardando...
                          </div>
                        ) : (
                          editingId ? 'Actualizar nota' : 'Crear nota'
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={cancelEdit}
                        className="px-6 py-3 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-700 transition-colors duration-200"
                      >
                        Cancelar
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            ) : selectedNote ? (
              /* Vista de nota seleccionada */
              <div className="bg-gray-800 rounded-xl shadow-xl border border-gray-700">
                <div className="px-6 py-4 border-b border-gray-700 flex justify-between items-center">
                  <h3 className="text-xl font-semibold text-white truncate">
                    {selectedNote.title}
                  </h3>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEdit(selectedNote)}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 shadow-md"
                    >
                      ✏️ Editar
                    </button>
                    <button
                      onClick={() => handleDelete(selectedNote.id)}
                      className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 shadow-md"
                    >
                      🗑️ Eliminar
                    </button>
                  </div>
                </div>
                <div className="p-6">
                  <div className="prose prose-invert max-w-none">
                    <p className="text-gray-300 whitespace-pre-wrap leading-relaxed">
                      {selectedNote.content}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-gray-700">
                    <div className="flex justify-between text-sm text-gray-500">
                      <span>
                        Creada: {selectedNote.createdAt?.toDate().toLocaleDateString('es-ES', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                      {selectedNote.updatedAt && selectedNote.updatedAt.toDate().getTime() !== selectedNote.createdAt?.toDate().getTime() && (
                        <span>
                          Editada: {selectedNote.updatedAt.toDate().toLocaleDateString('es-ES', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* Estado inicial - sin nota seleccionada */
              <div className="bg-gray-800 rounded-xl shadow-xl border border-gray-700 flex items-center justify-center h-96">
                <div className="text-center">
                  <div className="w-20 h-20 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">📝</span>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    Selecciona una nota
                  </h3>
                  <p className="text-gray-400 mb-6">
                    Elige una nota de la lista para verla o crear una nueva
                  </p>
                  <button
                    onClick={handleNewNote}
                    className="bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-white px-6 py-3 rounded-lg font-medium transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105"
                  >
                    + Crear nueva nota
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotesApp;