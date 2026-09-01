// TaskContext.jsx
import { createContext, useContext, useEffect, useState } from "react";
import {
  getTasksRequest,
  createTaskRequest,
  getTaskRequest,
  deleteTaskRequest,
  updateTaskRequest,
  toggleTaskDoneRequest,
} from "../api/tasks";
import { useAuth } from "./AuthContext";

export const TaskContext = createContext();

export const TaskContextProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const { isAuthenticated } = useAuth();

  // cargar todas las tareas cuando el usuario se autentica
  useEffect(() => {
    setTasks([]);
    if (!isAuthenticated) return;

    let cancelled = false;
    (async () => {
      try {
        const res = await getTasksRequest();
        if (cancelled) return;
        // si el backend devuelve { tasks: [...] } o directamente un array
        const taskArray = Array.isArray(res.data)
          ? res.data
          : res.data.tasks || [];
        setTasks(taskArray);
      } catch (error) {
        if (!cancelled) console.error("Error loading tasks:", error);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [isAuthenticated]);

  const loadTasks = async () => {
    if (!isAuthenticated) return;
    try {
      const res = await getTasksRequest();
      const taskArray = Array.isArray(res.data)
        ? res.data
        : res.data.tasks || [];
      setTasks(taskArray);
    } catch (error) {
      console.error("Error reloading tasks:", error);
    }
  };

  // obtener una tarea por id
  const getPost = async (id) => {
    try {
      const res = await getTaskRequest(id);
      return res.data;
    } catch (error) {
      console.error("Error getting task:", error);
      throw error;
    }
  };

  // crear una tarea
  const createTask = async (task) => {
    try {
      const res = await createTaskRequest(task);
      setTasks((prevTasks) => [...prevTasks, res.data]);
      return res.data;
    } catch (error) {
      console.error("Error creating task:", error);
      throw error;
    }
  };

  //Actualizar Tarea
  const updateTask = async (id, updatedFields) => {
    try {
      console.log("Updating task:", id, "with:", updatedFields);

      // Actualización optimista
      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task._id === id ? { ...task, ...updatedFields } : task
        )
      );

      const res = await updateTaskRequest(id, updatedFields);
      console.log("Update response:", res); // ← AÑADE ESTO PARA DEBUG

      // VERIFICAR LA ESTRUCTURA DE LA RESPUESTA
      const updatedTask = res.data || res; // ← Maneja ambas posibilidades

      // Actualizar con datos reales del servidor
      setTasks((prevTasks) =>
        prevTasks.map((task) => (task._id === id ? updatedTask : task))
      );

      return updatedTask;
    } catch (error) {
      console.error(
        "Error al actualizar tarea:",
        error.response?.data || error.message
      );

      // Revertir en caso de error recargando las tareas
      const res = await getTasksRequest();
      setTasks(res.data);

      throw error;
    }
  };

  //Marcar como realizada o pendiente una tarea
  const toggleTaskDone = async (id) => {
    const originalTasks = [...tasks];

    try {
      // Optimistic update
      setTasks((prev) =>
        prev.map((task) =>
          task._id === id ? { ...task, done: !task.done } : task
        )
      );

      // Backend call
      const res = await toggleTaskDoneRequest(id);

      if (res.data) {
        // Usar datos del servidor
        setTasks((prev) =>
          prev.map((task) => (task._id === id ? res.data : task))
        );
      }
      // Si no hay data, mantenemos el optimistic update
    } catch (error) {
      console.error("Toggle failed, reverting:", error);
      setTasks(originalTasks);
      throw error;
    }
  };

  // eliminar tarea
  const deleteTask = async (id) => {
    try {
      // Actualización optimista
      setTasks((prevTasks) => prevTasks.filter((task) => task._id !== id));

      await deleteTaskRequest(id);
    } catch (error) {
      console.error("Error al eliminar tarea:", error);

      // Revertir en caso de error recargando las tareas
      const res = await getTasksRequest();
      setTasks(res.data);

      throw error;
    }
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        getPost,
        createTask,
        updateTask,
        toggleTaskDone,
        deleteTask,
        loadTasks,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

// hook personalizado para usar el contexto
export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context)
    throw new Error("useTasks must be used within a TaskContextProvider");
  return context;
};
