import { useState } from "react";

export default function DoctorForm({ onSubmit, initialData = {} }) {
  const [doctor, setDoctor] = useState({
    name: initialData.name || "",
    specialization: initialData.specialization || "",
    department: initialData.department || "",
    qualification: initialData.qualification || "",
    experience: initialData.experience || "",
    phone: initialData.phone || "",
    email: initialData.email || "",
    password: "",
    gender: initialData.gender || "",
    status: initialData.status || "Unavailable",
    start_time: initialData.start_time || "",
    end_time: initialData.end_time || "",
  });

  const handleChange = (e) => {
    setDoctor({
      ...doctor,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(doctor);
  };

  return (
    <form onSubmit={handleSubmit} className="doctor-form">

      <input
        name="name"
        placeholder="Doctor Name"
        value={doctor.name}
        onChange={handleChange}
        required
      />

      <input
        name="specialization"
        placeholder="Specialization"
        value={doctor.specialization}
        onChange={handleChange}
        required
      />

      <input
        name="department"
        placeholder="Department"
        value={doctor.department}
        onChange={handleChange}
      />

      <input
        name="qualification"
        placeholder="Qualification"
        value={doctor.qualification}
        onChange={handleChange}
      />

      <input
        type="number"
        name="experience"
        placeholder="Years of Experience"
        value={doctor.experience}
        onChange={handleChange}
      />

      <input
        name="phone"
        placeholder="Phone"
        value={doctor.phone}
        onChange={handleChange}
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={doctor.email}
        onChange={handleChange}
        required
      />

      <input
        type="password"
        name="password"
        placeholder="Login Password"
        value={doctor.password}
        onChange={handleChange}
        required
      />

      <select
        name="gender"
        value={doctor.gender}
        onChange={handleChange}
        required
      >
        <option value="">Select Gender</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
        <option value="Other">Other</option>
      </select>

      <select
        name="status"
        value={doctor.status}
        onChange={handleChange}
      >
        <option value="Available">Available</option>
        <option value="Busy">Busy</option>
        <option value="Unavailable">Unavailable</option>
      </select>

      <label>Available From</label>
      <input
        type="time"
        name="start_time"
        value={doctor.start_time}
        onChange={handleChange}
      />

      <label>Available To</label>
      <input
        type="time"
        name="end_time"
        value={doctor.end_time}
        onChange={handleChange}
      />

      <button type="submit">
        Save Doctor
      </button>

    </form>
  );
}
