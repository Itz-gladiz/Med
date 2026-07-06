import api from "./api";

// Admin: get all appointments
export const getAppointments = () => {
  return api.get(`/admin/appointments`).then(res => res.data);
};

// Admin: get one appointment
export const getAppointmentById = (id) => {
  return api.get(`/admin/appointments/${id}`).then(res => res.data);
};

// Admin: update appointment
export const updateAppointment = (id, data) => {
  return api.put(`/admin/appointments/${id}`, data).then(res => res.data);
};

// Admin: delete appointment
export const deleteAppointment = (id) => {
  return api.delete(`/admin/appointments/${id}`).then(res => res.data);
};
