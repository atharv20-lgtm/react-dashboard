import { activities, stats } from "./data";

function csvCell(value) {
  const text = value.replaceAll('"', '""');
  return '"' + text + '"';
}

function reportTitle(title) {
  if ("=+-@".includes(title.trim().charAt(0))) {
    return "'" + title;
  }

  return title;
}

export function downloadReport(tasks) {
  const rows = [["Metric", "Value", "Change"]];

  for (const stat of stats) {
    rows.push([stat.title.toUpperCase(), stat.value, stat.change]);
  }

  rows.push([], ["User", "Team", "Action", "Time", "Status"]);

  for (const person of activities) {
    rows.push([person.name, person.team, person.action, person.time, person.status]);
  }

  rows.push([], ["Task", "Priority", "Due", "Status"]);

  for (const task of tasks) {
    const status = task.done ? "Completed" : "Open";
    rows.push([reportTitle(task.title), task.priority, task.due, status]);
  }

  const lines = [];

  for (const row of rows) {
    lines.push(row.map(csvCell).join(","));
  }

  const file = new Blob(["\ufeff", lines.join("\r\n")], {
    type: "text/csv;charset=utf-8"
  });

  const link = document.createElement("a");

  link.href = URL.createObjectURL(file);
  link.download = "Nexus-report.csv";
  link.click();

  setTimeout(() => URL.revokeObjectURL(link.href), 2000);
}
