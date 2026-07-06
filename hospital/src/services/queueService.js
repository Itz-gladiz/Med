import api from "./api";


export const getQueue = async () => {
  try {
    const res = await api.get("/queue");
    return res.data;
  } catch {
    return demoQueue;
  }
};

export const addToQueue = (data) => {
  return api.post("/queue", data);
};

export const updateQueue = async (id, data) => {
  try {
    return await api.put(`/queue/${id}`, data);
  } catch {
    return { success: true, id, data };
  }
};

export const callNextPatient = () => {
  return api.post("/queue/next");
};
