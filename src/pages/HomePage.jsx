import { useContext, useState } from "react";
import { TaskContext } from "../context/TaskContext";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";

const HomePage = () => {
  const { tasks } = useContext(TaskContext);
  const [editingTask, setEditingTask] = useState(null);

  const handleEditTask = (task) => {
    setEditingTask(task);
  };

  const handleCancelEdit = () => {
    setEditingTask(null);
  };

  const handleUpdateSuccess = () => {
    setEditingTask(null);
  };

  // Verificar que tasks existe y es un array
  const safeTasks = Array.isArray(tasks) ? tasks : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="container mx-auto px-4 py-6 sm:py-8 lg:py-10">
        {/* Header Mobile */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2">
            React Task Manager
          </h1>
          <p className="text-gray-400 text-sm sm:text-base">
            Organize your work and life, finally.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row lg:gap-6 xl:gap-8">
          {/* Formulario - Mobile first (arriba en mobile, izquierda en desktop) */}
          <div className="w-full lg:w-96 lg:flex-shrink-0 mb-6 lg:mb-0">
            <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-5 sm:p-6 shadow-xl lg:sticky lg:top-6">
              <div className="flex items-center gap-3 mb-5 sm:mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-white">
                  {editingTask ? "Edit Task" : "New Task"}
                </h2>
              </div>
              <TaskForm
                editingTask={editingTask}
                onCancelEdit={handleCancelEdit}
                onUpdateSuccess={handleUpdateSuccess}
              />
            </div>
          </div>

          {/* Lista de tareas */}
          <div className="flex-1 min-w-0">
            <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700/30 rounded-2xl p-5 sm:p-6 lg:p-8 shadow-xl">
              {/* Header de la sección */}
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-6">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-white mb-1">
                    Your Tasks
                  </h2>
                  {safeTasks.length > 0 && (
                    <p className="text-sm text-gray-400">
                      {safeTasks.length} {safeTasks.length === 1 ? 'task' : 'tasks'} in total
                    </p>
                  )}
                </div>
                {safeTasks.length > 0 && (
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-500/20 border border-blue-500/30 rounded-full">
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                    <span className="text-xs font-medium text-blue-300">
                      Active
                    </span>
                  </div>
                )}
              </div>

              {/* Grid de tareas o estado vacío */}
              {safeTasks.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 2xl:grid-cols-3 gap-4 sm:gap-5">
                  {safeTasks.map((task) =>
                    task?._id ? (
                      <TaskCard
                        key={task._id}
                        task={task}
                        onEdit={handleEditTask}
                      />
                    ) : null
                  )}
                </div>
              ) : (
                <div className="text-center py-12 sm:py-16 lg:py-20">
                  <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gray-700/50 rounded-2xl mb-5 sm:mb-6">
                    <svg
                      className="w-8 h-8 sm:w-10 sm:h-10 text-gray-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                      />
                    </svg>
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-300 mb-2">
                    No tasks yet
                  </h3>
                  <p className="text-sm sm:text-base text-gray-500 max-w-sm mx-auto">
                    Create your first task to get started and boost your productivity
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;