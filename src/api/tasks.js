import axiosInstance from "./axiosInstance";

export const getTasksRequest = async () => {
  return await axiosInstance.get("/tasks");
};

export const getTaskRequest = async (id) => {
  return await axiosInstance.get(`/tasks/${id}`);
};

export const createTaskRequest = async (task) => {
  return await axiosInstance.post("/tasks", task);
};

export const updateTaskRequest = async (id, newTaskFields) => {
  try {
    const response = await axiosInstance.put(`/tasks/${id}`, newTaskFields);
    return response.data;
  } catch (error) {
    console.error('Error in updateTaskRequest:', error);
    throw error; 
  }
};

export const toggleTaskDoneRequest = async (id) => {
  return await axiosInstance.patch(`/tasks/${id}/toggle`);
};

export const deleteTaskRequest = async (id) => {
  return await axiosInstance.delete(`/tasks/${id}`);
};
