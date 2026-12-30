
import React, { useEffect, useState } from "react";
import Employee from "./Employee";
import axios from "axios";

function AddEmployee() {
  const URL = "http://localhost:4000/employees";

  const [emp, setEmp] = useState({ name: "", email: "" });
  const [empdata, setEmpdata] = useState([]);
  const [editid, setEditid] = useState(null);

  async function fetchEmployee() {
    const response = await axios.get(URL);
    setEmpdata(response.data);
  }

  useEffect(() => {
    fetchEmployee();
  }, []);

  function handleChange(e) {
    setEmp({ ...emp, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      if (editid === null) {
        await axios.post(URL, emp);
      } else {
        await axios.put(`${URL}/${editid}`, emp);
        setEditid(null);
      }

      await fetchEmployee();
      setEmp({ name: "", email: "" });
    } catch (err) {
      console.log(err);
    }
  }

  async function handleDelete(id) {
    try {
      await axios.delete(`${URL}/${id}`);
      await fetchEmployee();
    } catch (err) {
      console.log(err);
    }
  }

  async function handleEdit(id) {
    try {
      const response = await axios.get(`${URL}/${id}`);

      setEmp({
        name: response.data.name,
        email: response.data.email
      });

      setEditid(id);
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <div>
      <h1>CRUD Operation Demo</h1>

      <form onSubmit={handleSubmit}>
        Name
        <input
          type="text"
          name="name"
          value={emp.name}
          onChange={handleChange}
        />

        <br />

        Email
        <input
          type="text"
          name="email"
          value={emp.email}
          onChange={handleChange}
        />

        <br />

        <button type="submit">
          {editid === null ? "AddEmployee" : "UpdateEmployee"}
        </button>
      </form>

      <Employee
        data={empdata}
        onDelete={handleDelete}
        onEdit={handleEdit}
      />
    </div>
  );
}

export default AddEmployee;
