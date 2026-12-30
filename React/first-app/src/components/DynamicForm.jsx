import React, { useState } from "react";

function DynamicForm() {
  const [todo, setTodo] = useState([{ name: "", label: "" }]);

  function addTodo() {
    setTodo([...todo, { name: "", label: "" }]);
  }

  function deleteTodo(i) {
    const newTodo = [...todo];
    newTodo.splice(i, 1);
    setTodo(newTodo);
  }

  function changeHandler(e, i) {
    const fieldName = e.target.name;
    const newTodo = [...todo];
    newTodo[i][fieldName] = e.target.value;
    setTodo(newTodo);
  }

  function submitHandler(e) {
    e.preventDefault();
    console.log(todo);
  }

  return (
    <form onSubmit={submitHandler}>
      {todo.map((e, index) => (
        <div key={index}>
          <input
            type="text"
            name="name"
            value={e.name}
            placeholder="Enter Name"
            onChange={(e1) => changeHandler(e1, index)}
          />

          <select
            name="label"
            value={e.label}
            onChange={(e1) => changeHandler(e1, index)}
          >
            <option value="">Select</option>
            <option value="Not Important">Not Important</option>
            <option value="Important">Important</option>
          </select>

          <button type="button" onClick={() => deleteTodo(index)}>
            Remove
          </button>
        </div>
      ))}

      <button type="button" onClick={addTodo}>Add</button>
      <button type="submit">Submit</button>
    </form>
  );
}

export default DynamicForm;