import { useState } from "react";
import { Input, Button } from "../common";

const QueueForm = ({ onSubmit }) => {
  const [queue, setQueue] = useState({
    service: "",
    priority: "",
  });

  const handleChange = (e) => {
    setQueue({
      ...queue,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(queue);
      }}
      className="space-y-4"
    >
      <Input
        label="Service"
        name="service"
        value={queue.service}
        onChange={handleChange}
      />

      <Input
        label="Priority"
        name="priority"
        value={queue.priority}
        onChange={handleChange}
      />

      <Button type="submit">
        Create Queue
      </Button>
    </form>
  );
};

export default QueueForm;