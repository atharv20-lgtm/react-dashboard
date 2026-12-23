import React from "react";
import { ArrowRight, CalendarDays, Flag, Plus } from "lucide-react";

export default function Tasks({
  tasks,
  view,
  query,
  filter,
  setFilter,
  navigate,
  openForm,
  toggleTask
}) {
  const completed = tasks.filter((task) => task.done).length;

  function matchesTask(task) {
    if (filter === "Open" && task.done) {
      return false;
    }

    if (filter === "Completed" && !task.done) {
      return false;
    }

    const text = [task.title, task.priority, task.due].join(" ");
    return text.toLowerCase().includes(query);
  }

  let visibleTasks = tasks.filter(matchesTask);

  if (view === "Dashboard") {
    visibleTasks = visibleTasks.slice(0, 4);
  }

  return (
    <article>
      <div className="panelhead">
        <h2>
          My tasks{" "}
          <small>
            {completed}/{tasks.length}
          </small>
        </h2>
        {view === "Tasks" ? (
          <select
            aria-label="Task status"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option>All</option>
            <option>Open</option>
            <option>Completed</option>
          </select>
        ) : (
          <button className="mini" aria-label="Create task" onClick={() => openForm()}>
            <Plus />
          </button>
        )}
      </div>

      {visibleTasks.map((task) => (
        <div className="task" key={task.id}>
          <input
            type="checkbox"
            aria-label={task.title}
            checked={task.done}
            onChange={() => toggleTask(task)}
          />

          <button title="Edit task" onClick={() => openForm(task)}>
            <strong>{task.title}</strong>
            <small>
              <span className={task.priority === "High Priority" ? "high" : ""}>
                <Flag size={13} /> {task.priority}
              </span>
              <CalendarDays size={14} /> {task.due}
            </small>
          </button>
        </div>
      ))}

      {visibleTasks.length === 0 && <p className="empty">No tasks to show</p>}

      {view === "Dashboard" && (
        <button className="link more" onClick={() => navigate("Tasks")}>
          View all tasks <ArrowRight size={16} />
        </button>
      )}
    </article>
  );
}
