import api from "./api";

export const getStatistics = () => {
  return api.get("/statistics");
};

export const getDashboardStats = () => {
  return api.get("/dashboard");
};

export const getPeakHours = () => {
  return api.get("/statistics/peak-hours");
};