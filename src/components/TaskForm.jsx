import React from "react";
import { Check, Trash2, X } from "lucide-react";

const days = [
  "Today",
  "Tomorrow",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday"
];

export default function TaskForm({ task, onSave, onDelete }) {
  function closeForm() {
    document.getElementById("task-dialog").close();
  }

  function handleSubmit(event) {
    event.preventDefault();

    const fields = event.currentTarget.elements;
    const title = fields.title.value.trim();

    if (!title) {
      return;
    }

    onSave({
      id: task.id,
      title: title,
      due: fields.due.value,
      priority: fields.priority.value,
      done: task.done
    });

    closeForm();
  }

  function handleDelete() {
    if (window.confirm("Delete this task?")) {
      onDelete(task.id);
      closeForm();
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="row">
        <h2 id="form-title">{task.id ? "Edit task" : "Add task"}</h2>
        <button type="button" aria-label="Close" onClick={closeForm}>
          <X />
        </button>
      </div>

      <label>
        Task name
        <input
          name="title"
          defaultValue={task.title}
          placeholder="What needs to be done?"
          required
          pattern=".*\S.*"
          maxLength="100"
          autoFocus
        />
      </label>

      <label>
        Due
        <select name="due" defaultValue={task.due}>
          {days.map((day) => (
            <option key={day}>{day}</option>
          ))}
        </select>
      </label>

      <label>
        Priority
        <select name="priority" defaultValue={task.priority}>
          <option>Normal</option>
          <option>High Priority</option>
        </select>
      </label>

      <div className="row">
        {task.id && (
          <button type="button" className="high" onClick={handleDelete}>
            <Trash2 /> Delete
          </button>
        )}
        <button type="submit" className="primary">
          <Check /> Save task
        </button>
      </div>
    </form>
  );
}
