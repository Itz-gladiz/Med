import { useEffect, useState } from "react";
import {
  getDepartments,
  createDepartment,
  updateDepartment,
  deleteDepartment,
} from "../../services/departmentService";

import DepartmentTable from "../../components/tables/DepartmentTable";
import DepartmentForm from "../../components/forms/DepartmentForm";

export default function Departments() {
  const [departments, setDepartments] = useState([]);
  const [selected, setSelected] = useState(null);

  const loadDepartments = async () => {
    const res = await getDepartments();
    setDepartments(res.data);
  };

  useEffect(() => {
    let active = true;

    const fetchDepartments = async () => {
      const res = await getDepartments();
      if (active) setDepartments(res.data);
    };

    fetchDepartments();
    return () => {
      active = false;
    };
  }, []);

  // Create or update
  const handleSubmit = async (data) => {
    if (selected) {
      await updateDepartment(selected.department_id, data);
    } else {
      await createDepartment(data);
    }

    setSelected(null);
    loadDepartments();
  };

  // Delete
  const handleDelete = async (id) => {
    await deleteDepartment(id);
    loadDepartments();
  };

  return (
    <div>
      <h2>Departments Management</h2>

      <DepartmentForm onSubmit={handleSubmit} selected={selected} />

      <hr />

      <DepartmentTable
        departments={departments}
        onEdit={setSelected}
        onDelete={handleDelete}
      />
    </div>
  );
}
