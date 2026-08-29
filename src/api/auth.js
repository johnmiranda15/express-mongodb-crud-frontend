import axiosInstance from "./axiosInstance";

export const registerRequest = async (userData) => {
  return await axiosInstance.post("/auth/register", userData);
};

export const loginRequest = async (credentials) => {
  return await axiosInstance.post("/auth/login", credentials);
};
