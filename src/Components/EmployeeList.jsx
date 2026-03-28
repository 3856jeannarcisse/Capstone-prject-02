import EmployeeCard from "./EmployeeCard";

function EmployeeList({ employees }) {
  return (
    <div>
      {employees.map((emp, index) => (
        <EmployeeCard key={index} {...emp} />
      ))}
    </div>
  );
}

export default EmployeeList;