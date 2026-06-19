import AssignmentCard from "./AssignmentCard";

function AssignmentList({ assignments, fetchAssignments }) {
  return (
    <>
      {assignments.map((assignment) => (
        <AssignmentCard
          key={assignment.id}
          assignment={assignment}
          fetchAssignments={fetchAssignments}
        />
      ))}
    </>
  );
}

export default AssignmentList;