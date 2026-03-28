function EmployeeCard({ name, position, department, status }) {
  return (
    <div className="card">
      <h3>{name}</h3>
      <p>Poste: {position}</p>
      <p>Département: {department}</p>
      <p>Status: {status ? "Actif" : "Inactif"}</p>
    </div>
  );
}

export default EmployeeCard;