import { useEffect, useState } from "react";
import AssignmentForm from "../components/AssignmentForm";
import AssignmentList from "../components/AssignmentList";

function Assignments() {
  const [assignments, setAssignments] = useState([]);

  useEffect(() => {
    fetchAssignments();
  }, []);

  const fetchAssignments = () => {
    const data =
      JSON.parse(localStorage.getItem("assignments")) || [];

    setAssignments(data);
  };

  return (
    <div className="container mt-4">
      <AssignmentForm fetchAssignments={fetchAssignments} />

      <AssignmentList
        assignments={assignments}
        fetchAssignments={fetchAssignments}
      />
    </div>
  );
}

export default Assignments;