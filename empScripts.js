
let employees = [];

let editIndex = -1;

const form = document.getElementById('employeeForm');
const employeeTable = document.getElementById('employeeTable');

form.addEventListener('submit', function(event) {

    event.preventDefault();

    let empid = document.getElementById('empid').value.trim();
    let name = document.getElementById('name').value.trim();
    let email = document.getElementById('email').value.trim();
    let qualification = document.getElementById('qualification').value.trim();

    let employee = {
        empid: empid,
        name: name,
        email: email,
        qualification: qualification
    };

   
    if (editIndex === -1) {

        employees.push(employee);

    }
    else {

        employees[editIndex] = employee;

        editIndex = -1;

        form.querySelector('button[type="submit"]').textContent = "Add Employee";

    }

    displayEmployees();

    form.reset();

});


function displayEmployees() {

    employeeTable.innerHTML = '';

    employees.forEach(function(employee, index) {

        let row = document.createElement('tr');

        let values = [
            employee.empid,
            employee.name,
            employee.email,
            employee.qualification
        ];

        values.forEach(function(value) {

            let cell = document.createElement('td');

            cell.textContent = value;

            row.appendChild(cell);

        });

        
        let actionCell = document.createElement('td');

        
        let editBtn = document.createElement('button');

        editBtn.textContent = "Edit";
        editBtn.classList.add('edit-btn');

        editBtn.addEventListener('click', function() {

            editEmployee(index);

        });

        
        let deleteBtn = document.createElement('button');

        deleteBtn.textContent = "Delete";
        deleteBtn.classList.add('delete-btn');

        deleteBtn.addEventListener('click', function() {

            deleteEmployee(index);

        });

        actionCell.appendChild(editBtn);

        actionCell.appendChild(deleteBtn);

        row.appendChild(actionCell);

        employeeTable.appendChild(row);

    });

}


function editEmployee(index) {

    let employee = employees[index];

    document.getElementById('empid').value = employee.empid;

    document.getElementById('name').value = employee.name;

    document.getElementById('email').value = employee.email;

    document.getElementById('qualification').value = employee.qualification;

    editIndex = index;

    form.querySelector('button[type="submit"]').textContent = "Update Employee";

}

function deleteEmployee(index) {

    employees.splice(index, 1);

    if (editIndex === index) {

        editIndex = -1;

        form.reset();

        form.querySelector('button[type="submit"]').textContent = "Add Employee";

    }
    else if (editIndex > index) {

        editIndex--;

    }

    displayEmployees();

}
