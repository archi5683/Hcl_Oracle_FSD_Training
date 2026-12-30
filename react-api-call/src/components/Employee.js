
import React from "react";

function Employee(props) {
  return (
    <div>
      <table border="1">
        <thead>
          <tr>
            <th>EmpId</th>
            <th>Name</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {props.data.map((e, i) => (
            <tr key={e.id}>
              <td>{e.id}</td>
              <td>{e.name}</td>
              <td>{e.email}</td>

              <td>
                <button
                  style={{ backgroundColor: "red" }}
                  onClick={() => props.onDelete(e.id)}
                >
                  Remove
                </button>

                <button
                  style={{ backgroundColor: "green" }}
                  onClick={() => props.onEdit(e.id)}
                >
                  Edit
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Employee;
