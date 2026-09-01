import { useContext, useState } from "react";
import { TaskContext } from "../context/TaskContext";

const TaskCard = ({ task, onEdit }) => {
  const { deleteTask, toggleTaskDone } = useContext(TaskContext);
  const [isToggling, setIsToggling] = useState(false);

  // Validar que task existe y tiene _id
  if (!task || !task._id) {
    return (
      <div className="bg-red-900/20 border border-red-500/30 rounded-xl p-4 backdrop-blur-sm">
        <p className="text-red-400 text-sm">Invalid task data</p>
      </div>
    );
  }

  const handleToggleStatus = async () => {
    setIsToggling(true);
    try {
      await toggleTaskDone(task._id);
    } catch (error) {
      console.error('Error toggling task status:', error);
    } finally {
      setIsToggling(false);
    }
  };

  const handleEdit = () => {
    onEdit(task);
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask(task._id);
    }
  };

  return (
    <div data-testid="task-card" className={`group relative bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-sm border rounded-xl p-4 sm:p-5 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl ${
      task.done 
        ? 'border-green-500/30 hover:border-green-500/50' 
        : 'border-gray-700/50 hover:border-blue-500/50'
    }`}>
      {/* Efecto de brillo en hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-purple-500/0 to-pink-500/0 group-hover:from-blue-500/5 group-hover:via-purple-500/5 group-hover:to-pink-500/5 rounded-xl transition-all duration-300 pointer-events-none" />

      {/* Contenido */}
      <div className="relative">
        {/* Header con checkbox y badge */}
        <div className="flex items-start gap-3 mb-3">
          {/* Checkbox personalizado */}
          <button
            onClick={handleToggleStatus}
            disabled={isToggling}
            aria-label={task.done ? "Mark as pending" : "Mark as done"}
            className={`flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-md border-2 flex items-center justify-center transition-all duration-300 mt-0.5 ${
              task.done
                ? 'bg-green-500 border-green-500'
                : 'border-gray-600 hover:border-blue-400 bg-gray-900/50'
            } ${isToggling ? 'opacity-50 cursor-not-allowed animate-pulse' : 'cursor-pointer'}`}
          >
            {task.done && (
              <svg
                className="w-3 h-3 sm:w-4 sm:h-4 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            )}
          </button>

          {/* Título */}
          <div className="flex-1 min-w-0">
            <h3 className={`text-base sm:text-lg font-semibold transition-all duration-300 break-words ${
              task.done 
                ? "line-through text-gray-500" 
                : "text-gray-100"
            }`}>
              {task.title || "Untitled Task"}
            </h3>
          </div>

          {/* Badge de estado */}
          <span className={`flex-shrink-0 px-2 sm:px-2.5 py-1 rounded-full text-xs font-medium transition-all duration-300 ${
            task.done 
              ? "bg-green-500/20 text-green-400 border border-green-500/30" 
              : "bg-amber-500/20 text-amber-400 border border-amber-500/30"
          }`}>
            {task.done ? "Done" : "Pending"}
          </span>
        </div>

        {/* Descripción */}
        <p className={`text-sm sm:text-base leading-relaxed mb-4 break-words transition-colors duration-300 ${
          task.done ? 'text-gray-500' : 'text-gray-400'
        }`}>
          {task.description || "No description"}
        </p>

        {/* Separador sutil */}
        <div className="h-px bg-gradient-to-r from-transparent via-gray-700/50 to-transparent mb-4" />

        {/* Botones de acción */}
        <div className="flex flex-wrap gap-2">
          {/* Botón Complete/Undo */}
          <button
            onClick={handleToggleStatus}
            disabled={isToggling}
            aria-label={task.done ? "Undo" : "Complete"}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200 ${
              task.done
                ? "bg-gray-700/80 text-gray-300 hover:bg-gray-700 border border-gray-600/50"
                : "bg-green-500/20 text-green-400 hover:bg-green-500/30 border border-green-500/30 hover:border-green-500/50"
            } ${isToggling ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {isToggling ? (
              <svg className="animate-spin w-3.5 h-3.5" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
            ) : (
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={task.done ? "M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" : "M5 13l4 4L19 7"} />
              </svg>
            )}
            <span className="hidden xs:inline">{task.done ? "Undo" : "Complete"}</span>
          </button>
          
          {/* Botón Edit */}
          <button 
            onClick={handleEdit}
            aria-label="Edit"
            className="flex items-center gap-1.5 px-3 py-2 bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/30 hover:border-blue-500/50 rounded-lg text-blue-400 text-xs sm:text-sm font-medium transition-all duration-200"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            <span className="hidden xs:inline">Edit</span>
          </button>

          {/* Botón Delete */}
          <button 
            onClick={handleDelete}
            aria-label="Delete"
            className="flex items-center gap-1.5 px-3 py-2 bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 hover:border-red-500/50 rounded-lg text-red-400 text-xs sm:text-sm font-medium transition-all duration-200 ml-auto"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            <span className="hidden xs:inline">Delete</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;