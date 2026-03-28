import { useState } from "react";
import EmployeeList from "./components/EmployeeList";
import EmployeeForm from "./components/EmployeeForm";
import { initialEmployees } from "./data/employees";
import "./App.css"; 

function App() {
  const [employees, setEmployees] = useState(initialEmployees);

  const addEmployee = (newEmployee) => {
    setEmployees([...employees, newEmployee]);
  };

  return (
    <div className="container">
      <h1>RH Dashboard</h1>

      <EmployeeForm addEmployee={addEmployee} />

      <EmployeeList employees={employees} />
    </div>
  );
}

export default App;