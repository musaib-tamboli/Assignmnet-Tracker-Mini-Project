import { FaCheck, FaTrash } from "react-icons/fa";

function AssignmentCard({
  assignment,
  fetchAssignments,
}) {

  const deleteAssignment = () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this assignment?"
    );

    if (!confirmDelete) return;

    const assignments =
      JSON.parse(localStorage.getItem("assignments")) || [];

    const updatedAssignments =
      assignments.filter(
        (item) => item.id !== assignment.id
      );

    localStorage.setItem(
      "assignments",
      JSON.stringify(updatedAssignments)
    );

    fetchAssignments();
  };

  const updateStatus = () => {
    const assignments =
      JSON.parse(localStorage.getItem("assignments")) || [];

    const updatedAssignments =
      assignments.map((item) =>
        item.id === assignment.id
          ? {
              ...item,
              status:
                item.status === "Pending"
                  ? "Submitted"
                  : "Pending",
            }
          : item
      );

    localStorage.setItem(
      "assignments",
      JSON.stringify(updatedAssignments)
    );

    fetchAssignments();
  };

  return (
    <div className="card shadow-sm border-0 mb-3">
      <div className="card-body">

        <div className="d-flex justify-content-between align-items-center">

          <h5 className="mb-0 fw-bold">
            {assignment.title}
          </h5>

          <span
            className={`badge ${
              assignment.priority === "High"
                ? "bg-danger"
                : assignment.priority === "Medium"
                ? "bg-warning text-dark"
                : "bg-success"
            }`}
          >
            {assignment.priority}
          </span>

        </div>

        <hr />

        <p>
          <strong>Subject:</strong>{" "}
          {assignment.subject}
        </p>

        <p>
          <strong>Deadline:</strong>{" "}
          {assignment.deadline}
        </p>

        <p>
          <strong>Status:</strong>{" "}
          <span
            className={`badge ${
              assignment.status === "Submitted"
                ? "bg-success"
                : "bg-secondary"
            }`}
          >
            {assignment.status}
          </span>
        </p>

        <div className="d-flex gap-2 mt-3">

          <button
            className="btn btn-success btn-sm"
            onClick={updateStatus}
          >
            <FaCheck className="me-1" />
            Status
          </button>

          <button
            className="btn btn-danger btn-sm"
            onClick={deleteAssignment}
          >
            <FaTrash className="me-1" />
            Delete
          </button>

        </div>

      </div>
    </div>
  );
}

export default AssignmentCard;