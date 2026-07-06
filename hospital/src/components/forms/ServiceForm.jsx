import { useState } from "react";
import { Input, Button } from "../common";

const ServiceForm = ({ onSubmit }) => {
  const [service, setService] = useState({
    name: "",
    averageTime: "",
  });

  const handleChange = (e) => {
    setService({
      ...service,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(service);
      }}
      className="space-y-4"
    >
      <Input
        label="Service Name"
        name="name"
        value={service.name}
        onChange={handleChange}
      />

      <Input
        label="Average Service Time (minutes)"
        name="averageTime"
        type="number"
        value={service.averageTime}
        onChange={handleChange}
      />

      <Button type="submit">
        Save Service
      </Button>
    </form>
  );
};

export default ServiceForm;