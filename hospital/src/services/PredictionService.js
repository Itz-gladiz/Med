import api from "./api";

export const predictWaitingTime = async (data) => {
  const response = await api.post("/predict", data);
  return response.data;
};

export const getModelStats = async () => {
  const response = await api.get("/model/stats");
  return response.data;
};