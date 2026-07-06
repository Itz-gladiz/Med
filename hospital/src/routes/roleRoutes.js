export const roleRoutes = {
  admin: [
    "/",
    "/patients",
    "/doctors",
    "/appointments",
    "/queue",
    "/ml/predict",
    "/ml/stats",
    "/ml/dataset",
  ],

  doctor: [
    "/",
    "/queue",
    "/appointments",
  ],

  receptionist: [
    "/",
    "/patients",
    "/appointments",
    "/queue",
  ],
};