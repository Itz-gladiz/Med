export const required = (v) => (!v || !String(v).trim()) ? 'This field is required' : null;
export const isEmail = (v) => !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? 'Invalid email address' : null;
export const isPhone = (v) => !/^\+?[\d\s\-()]{8,}$/.test(v) ? 'Invalid phone number' : null;
export const minLen = (n) => (v) => String(v).length < n ? `Must be at least ${n} characters` : null;

export const validatePatient = (data) => {
  const errors = {};
  if (!data.firstName) errors.firstName = 'Required';
  if (!data.lastName) errors.lastName = 'Required';
  if (!data.dob) errors.dob = 'Required';
  if (!data.gender) errors.gender = 'Required';
  if (!data.department) errors.department = 'Required';
  if (data.phone && isPhone(data.phone)) errors.phone = isPhone(data.phone);
  if (data.email && isEmail(data.email)) errors.email = isEmail(data.email);
  return errors;
};

export const validateDoctor = (data) => {
  const errors = {};
  if (!data.firstName) errors.firstName = 'Required';
  if (!data.lastName) errors.lastName = 'Required';
  if (!data.specialty) errors.specialty = 'Required';
  if (!data.department) errors.department = 'Required';
  if (data.email && isEmail(data.email)) errors.email = isEmail(data.email);
  return errors;
};

export const validateLogin = (data) => {
  const errors = {};
  if (!data.email) errors.email = 'Required';
  else if (isEmail(data.email)) errors.email = isEmail(data.email);
  if (!data.password) errors.password = 'Required';
  else if (data.password.length < 6) errors.password = 'Min 6 characters';
  return errors;
};