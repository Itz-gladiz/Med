import { useState } from "react";
import { Input, Button } from "../common";

const UserForm = ({ onSubmit }) => {
  const [user, setUser] = useState({
    fullName: "",
    email: "",
    role: "",
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(user);
      }}
      className="space-y-4"
    >
      <Input
        label="Full Name"
        name="fullName"
        value={user.fullName}
        onChange={handleChange}
      />

      <Input
        label="Email"
        name="email"
        type="email"
        value={user.email}
        onChange={handleChange}
      />

      <Input
        label="Role"
        name="role"
        value={user.role}
        onChange={handleChange}
      />

      <Button type="submit">
        Save User
      </Button>
    </form>
  );
};

export default UserForm;