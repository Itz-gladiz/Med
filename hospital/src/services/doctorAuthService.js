import api from "./api";

// Doctor login
export const loginDoctor = async (data) => {
  const res = await api.post("/doctor-auth/login", data);
  return res.data; // { token, role, doctor }
};
