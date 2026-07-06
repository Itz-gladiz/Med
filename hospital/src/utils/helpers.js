export const formatDate = (d) => new Date(d).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'});
export const formatTime = (t) => t;
export const formatDateTime = (d) => new Date(d).toLocaleString('en-GB',{dateStyle:'medium',timeStyle:'short'});
export const getInitials = (name) => name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
export const generateId = (prefix) => `${prefix}-${String(Date.now()).slice(-4)}`;
export const clsx = (...args) => args.filter(Boolean).join(' ');
export const wait = (ms) => new Promise(r => setTimeout(r, ms));

export const mlPredict = ({ dept, day, time, priority, queueSize, doctors }) => {
  let base = 20;
  const deptMap = { Emergency:30, Cardiology:10, Orthopedics:14, Neurology:8, Pediatrics:4, Dermatology:3, 'General Medicine':6 };
  base += deptMap[dept] || 5;
  if(['Friday','Monday'].includes(day)) base += 12;
  if(['Saturday','Sunday'].includes(day)) base -= 10;
  if(time === 'Noon (12-14)' || time === 'Afternoon (14-18)') base += 15;
  if(time === 'Evening (18-22)') base += 6;
  if(priority === 'Emergency') base -= 18;
  else if(priority === 'Urgent') base -= 8;
  base += queueSize * 2.5;
  base -= doctors * 4;
  return Math.max(2, Math.min(120, Math.round(base)));
};