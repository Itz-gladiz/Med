import api from "./api";

// Get all doctors
export const getDoctors = async () => {
  const res = await api.get("/doctors");
  return res.data;
};

// Get one doctor
export const getDoctor = async (id) => {
  const res = await api.get(`/doctors/${id}`);
  return res.data;
};

// Create doctor
export const createDoctor = async (data) => {
  const res = await api.post("/doctors", data);
  return res.data;
};

// Update doctor
export const updateDoctor = async (id, data) => {
  const res = await api.put(`/doctors/${id}`, data);
  return res.data;
};

// Delete doctor
export const deleteDoctor = async (id) => {
  const res = await api.delete(`/doctors/${id}`);
  return res.data;
};