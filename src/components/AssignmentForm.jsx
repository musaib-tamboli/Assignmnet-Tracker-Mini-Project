import { useState } from "react";

function AssignmentForm({ fetchAssignments }) {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [deadline, setDeadline] = useState("");
  const [priority, setPriority] = useState("Medium");

  const handleSubmit = (e) => {
    e.preventDefault();

    const assignments =
      JSON.parse(localStorage.getItem("assignments")) || [];

    const newAssignment = {
      id: Date.now(),
      title,
      subject,
      deadline,
      priority,
      status: "Pending",
    };

    assignments.push(newAssignment);

    localStorage.setItem(
      "assignments",
      JSON.stringify(assignments)
    );

    setTitle("");
    setSubject("");
    setDeadline("");
    setPriority("Medium");

    fetchAssignments();
  };

  return (
    <form className="card p-4 mb-4" onSubmit={handleSubmit}>
      <input
        className="form-control mb-3"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <input
        className="form-control mb-3"
        placeholder="Subject"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        required
      />

      <input
        className="form-control mb-3"
        type="date"
        value={deadline}
        onChange={(e) => setDeadline(e.target.value)}
        required
      />

      <select
        className="form-select mb-3"
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      <button className="btn btn-primary">
        Add Assignment
      </button>
    </form>
  );
}

export default AssignmentForm;