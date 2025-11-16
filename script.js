const API_URL = "https://employee-backend-02-ip7g.onrender.com"; // your deployed backend URL

// Load all employees
async function loadEmployees() {
  try {
    const res = await fetch(`${API_URL}/employees`);
    if (!res.ok) throw new Error(`Failed to fetch: ${res.status}`);
    const employees = await res.json();

    const table = document.getElementById("employeeTable");
    let rows = ""; // build table rows as a string

    employees.forEach(emp => {
      rows += `
        <tr>
          <td><input id="name-${emp._id}" value="${emp.name}" /></td>
          <td><input id="position-${emp._id}" value="${emp.position}" /></td>
          <td><input id="salary-${emp._id}" value="${emp.salary}" type="number" /></td>
          <td>Present</td>
          <td>
            <button onclick="updateEmployee('${emp._id}')">Update</button>
            <button onclick="deleteEmployee('${emp._id}')">Delete</button>
          </td>
        </tr>`;
    });

    table.innerHTML = rows; // assign all rows at once
  } catch (error) {
    console.error("Error loading employees:", error);
    alert("Error loading employees. Check console for details.");
  }
}

// Add new employee
async function addEmployee() {
  const name = document.getElementById("name").value.trim();
  const position = document.getElementById("position").value.trim();
  const salary = Number(document.getElementById("salary").value);

  if (!name || !position || isNaN(salary)) {
    alert("Please fill all fields correctly");
    return;
  }

  try {
    const res = await fetch(`${API_URL}/employees`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, position, salary })
    });

    const data = await res.json();

    if (res.ok) {
      alert("Employee added successfully!");
      document.getElementById("name").value = "";
      document.getElementById("position").value = "";
      document.getElementById("salary").value = "";
      loadEmployees();
    } else {
      alert(`Failed to add employee: ${data.message || JSON.stringify(data)}`);
    }
  } catch (error) {
    console.error("Error adding employee:", error);
    alert("Error adding employee. Check console for details.");
  }
}

// Update employee
async function updateEmployee(id) {
  const name = document.getElementById(`name-${id}`).value.trim();
  const position = document.getElementById(`position-${id}`).value.trim();
  const salary = Number(document.getElementById(`salary-${id}`).value);

  if (!name || !position || isNaN(salary)) {
    alert("Please fill all fields correctly");
    return;
  }

  try {
    const res = await fetch(`${API_URL}/employees/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, position, salary })
    });

    if (res.ok) {
      alert("Employee updated!");
      loadEmployees();
    } else {
      const data = await res.json();
      alert(`Failed to update: ${data.message || JSON.stringify(data)}`);
    }
  } catch (error) {
    console.error("Error updating employee:", error);
    alert("Error updating employee. Check console for details.");
  }
}

// Delete employee
async function deleteEmployee(id) {
  try {
    const res = await fetch(`${API_URL}/employees/${id}`, { method: "DELETE" });

    if (res.ok) {
      alert("Employee deleted!");
      loadEmployees();
    } else {
      const data = await res.json();
      alert(`Failed to delete: ${data.message || JSON.stringify(data)}`);
    }
  } catch (error) {
    console.error("Error deleting employee:", error);
    alert("Error deleting employee. Check console for details.");
  }
}

// Load employees on page load
window.onload = loadEmployees;
