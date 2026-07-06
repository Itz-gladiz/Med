import { useState } from "react";
import { Input, Button } from "../common";

const CounterForm = ({ onSubmit }) => {
  const [counter, setCounter] = useState({
    name: "",
    department: "",
  });

  const handleChange = (e) => {
    setCounter({
      ...counter,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(counter);
      }}
      className="space-y-4"
    >
      <Input
        label="Counter Name"
        name="name"
        value={counter.name}
        onChange={handleChange}
      />

      <Input
        label="Department"
        name="department"
        value={counter.department}
        onChange={handleChange}
      />

      <Button type="submit">
        Save Counter
      </Button>
    </form>
  );
};

export default CounterForm;