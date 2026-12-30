
import React, { useState } from "react";
import "../Emp.css";
import ShowEmployee from "./ShowEmployee";

function EmployeeForm() {

    const [emp, setEmp] = useState({});
    const [employees, setEmployees] = useState([]);

    function handleEvent(e) {
        const { name, value } = e.target;

        setEmp({ ...emp, [name]: value });
    }

    function addUser() {
        setEmployees([...employees, emp]);
        setEmp({});
    }

    return (
        <div>
            <h2>Employee Form</h2>

            User Name
            <input
                type="text"
                name="uname"
                value={emp.uname || ""}
                onChange={handleEvent}
            />

            Email
            <input
                type="text"
                name="email"
                value={emp.email || ""}
                onChange={handleEvent}
            />

            Department
            <input
                type="text"
                name="department"
                value={emp.department || ""}
                onChange={handleEvent}
            />

            <button onClick={addUser}>Add User</button>

            <ShowEmployee employees={employees} />
        </div>
    );
}

export default EmployeeForm;
