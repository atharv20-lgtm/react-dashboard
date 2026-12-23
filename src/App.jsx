import React, { useState } from "react";
import { Download, Plus, SlidersHorizontal } from "lucide-react";

import Navigation from "./components/Navigation";
import SummaryCards from "./components/SummaryCards";
import Activity, { Directory } from "./components/Activity";
import Tasks from "./components/Tasks";
import TaskForm from "./components/TaskForm";

import { descriptions } from "./data";
import { load, loadTasks, save } from "./storage";
import { downloadReport } from "./report";

const newTask = { title: "", due: "Today", priority: "Normal", done: false };

export default function App() {
  const [page, setPage] = useState("Dashboard");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [tasks, setTasks] = useState(loadTasks);
  const [selectedTask, setSelectedTask] = useState(null);

  const [compact, setCompact] = useState(() => load("nexus.compact", false));
  const [dark, setDark] = useState(() => load("nexus.dark", false));

  const query = search.trim().toLowerCase();
  const view = query ? "Search" : page;
  const showBoth = view === "Dashboard" || view === "Search";
  const openCount = tasks.filter((task) => !task.done).length;

  let heading = view;

  if (view === "Dashboard") {
    heading = "Dashboard overview";
  }

  if (view === "Search") {
    heading = "Search results";
  }

  function navigate(destination) {
    setPage(destination);
    setSearch("");
    setFilter("All");
    window.scrollTo(0, 0);
  }

  function searchWorkspace(text) {
    setSearch(text);
    setFilter("All");
  }

  function changeTheme() {
    setDark(!dark);
    save("nexus.dark", !dark);
  }

  function changeLayout() {
    setCompact(!compact);
    save("nexus.compact", !compact);
  }

  function openForm(task = newTask) {
    setSelectedTask(task);
    document.getElementById("task-dialog").showModal();
  }

  function saveTasks(nextTasks) {
    setTasks(nextTasks);
    save("nexus.tasks", nextTasks);
  }

  function addTask(task) {
    const addedTask = { ...task, id: Date.now() };
    saveTasks([addedTask, ...tasks]);
  }

  function updateTask(updatedTask) {
    const nextTasks = tasks.map((task) => {
      if (task.id === updatedTask.id) {
        return updatedTask;
      }

      return task;
    });

    saveTasks(nextTasks);
  }

  function toggleTask(task) {
    updateTask({ ...task, done: !task.done });
  }

  function saveForm(task) {
    if (task.id) {
      updateTask(task);
      navigate("Tasks");
    } else {
      addTask(task);
      navigate(page === "Dashboard" ? "Dashboard" : "Tasks");
    }
  }

  function deleteTask(id) {
    const remainingTasks = tasks.filter((task) => task.id !== id);
    saveTasks(remainingTasks);
  }

  return (
    <div className={compact ? "compact" : ""} data-theme={dark ? "dark" : "light"}>
      <div className="body">
        <Navigation
          page={page}
          navigate={navigate}
          openCount={openCount}
          search={search}
          onSearch={searchWorkspace}
          dark={dark}
          changeTheme={changeTheme}
        />

        <main>
          <div className="heading">
            <div>
              <h1>{heading}</h1>
              <p>{descriptions[view]}</p>
            </div>

            <div className="row">
              <button className="outline" onClick={() => downloadReport(tasks)}>
                <Download /> Export report
              </button>
              <button className="primary" onClick={() => openForm()}>
                <Plus /> Add task
              </button>
            </div>
          </div>

          {view === "Dashboard" && <SummaryCards />}

          <section className={showBoth ? "panels" : "single"}>
            {(showBoth || view === "Activity") && (
              <Activity
                view={view}
                query={query}
                filter={filter}
                setFilter={setFilter}
                navigate={navigate}
              />
            )}

            {(showBoth || view === "Tasks") && (
              <Tasks
                tasks={tasks}
                view={view}
                query={query}
                filter={filter}
                setFilter={setFilter}
                navigate={navigate}
                openForm={openForm}
                toggleTask={toggleTask}
              />
            )}

            {(view === "Users" || view === "Projects") && <Directory view={view} />}

            {view === "Settings" && (
              <article>
                <label className="detail row">
                  <SlidersHorizontal /> Compact layout
                  <input type="checkbox" checked={compact} onChange={changeLayout} />
                </label>
                <p className="detail">
                  Tasks and preferences are saved in this browser. Workspace totals are
                  fixed snapshots. Trend lines are illustrative.
                </p>
              </article>
            )}
          </section>
        </main>
      </div>

      <dialog
        id="task-dialog"
        aria-labelledby="form-title"
        onClose={() => setSelectedTask(null)}
      >
        {selectedTask && (
          <TaskForm task={selectedTask} onSave={saveForm} onDelete={deleteTask} />
        )}
      </dialog>
    </div>
  );
}
