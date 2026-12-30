
// import React from "react";

const { useState } = require("react");

// function ShowEmployee(props) {
//     return (
//         <div>
//             <h2>Employee Details</h2>

//             <table border="1" cellPadding="10" cellSpacing="0">
//                 <thead>
//                     <tr>
//                         <th>S.No.</th>
//                         <th>Name</th>
//                         <th>Email</th>
//                         <th>Department</th>
//                     </tr>
//                 </thead>

//                 <tbody>
//                     {props.employees.map((emp, index) => (
//                         <tr key={index}>
//                             <td>{index + 1}</td>
//                             <td>{emp.uname}</td>
//                             <td>{emp.email}</td>
//                             <td>{emp.department}</td>
//                         </tr>
//                     ))}
//                 </tbody>
//             </table>
//         </div>
//     );
// }

// export default ShowEmployee;

import React, { useState } from "react";

function DynamicForm() {

    const [todo, setTodo] = useState([
        { name: "", label: "" }
    ]);

    // Add new row
    function addTodo() {
        setTodo([...todo, { name: "", label: "" }]);
    }

    // Update input values
    function handleChange(index, e) {
        const newTodo = [...todo];

        newTodo[index][e.target.name] = e.target.value;

        setTodo(newTodo);
    }

    // Delete row
    function deleteTodo(index) {
        const newTodo = todo.filter((item, i) => i !== index);
        setTodo(newTodo);
    }

    return (
        <div>
            <h2>Dynamic Form</h2>

            {todo.map((item, index) => (
                <div key={index}>

                    <input
                        type="text"
                        name="name"
                        value={item.name}
                        placeholder="Enter name"
                        onChange={(e) => handleChange(index, e)}
                    />

                    <select
                        name="label"
                        value={item.label}
                        onChange={(e) => handleChange(index, e)}
                    >
                        <option value="">Select Label</option>
                        <option value="Work">Work</option>
                        <option value="Personal">Personal</option>
                        <option value="College">College</option>
                    </select>

                    <button onClick={() => deleteTodo(index)}>
                        Delete
                    </button>

                </div>
            ))}

            <button onClick={addTodo}>
                Add More
            </button>

        </div>
    );
}

export default DynamicForm;

