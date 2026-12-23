import React from "react";
import { ArrowRight } from "lucide-react";

import { activities } from "../data";

export default function Activity({ view, query, filter, setFilter, navigate }) {
  function matchesActivity(person) {
    if (filter !== "All" && person.status !== filter) {
      return false;
    }

    const text = [person.name, person.team, person.action, person.status].join(" ");
    return text.toLowerCase().includes(query);
  }

  const results = activities.filter(matchesActivity);

  return (
    <article>
      <div className="panelhead">
        <h2>Recent activity</h2>
        {view === "Dashboard" && (
          <button className="link" onClick={() => navigate("Activity")}>
            View all <ArrowRight size={16} />
          </button>
        )}
        {view === "Activity" && (
          <select
            aria-label="Activity status"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option>All</option>
            <option>Pending</option>
            <option>Completed</option>
          </select>
        )}
      </div>

      <div className="entry labels">
        <span>User</span>
        <span>Action</span>
        <span>Time</span>
        <span>Status</span>
      </div>

      {results.map((person) => (
        <div className="entry" key={person.name}>
          <div className="row">
            <span className={"avatar " + person.initials}>{person.initials}</span>
            <div>
              <strong>{person.name}</strong>
              <small>{person.team}</small>
            </div>
          </div>
          <span>{person.action}</span>
          <small>{person.time}</small>
          <em className={person.status}>
            <i /> {person.status}
          </em>
        </div>
      ))}

      {results.length === 0 && <p className="empty">No matching activity</p>}
    </article>
  );
}

export function Directory({ view }) {
  const showProjects = view === "Projects";
  let people = activities;

  if (showProjects) {
    people = activities.filter((person) => person.action.includes("project"));
  }

  return (
    <article>
      {people.map((person) => (
        <div className="detail row" key={person.name}>
          <span className={"avatar " + person.initials}>{person.initials}</span>
          <div>
            <strong>{showProjects ? person.action : person.name}</strong>
            <small>
              {person.team} · {showProjects ? person.name : person.action}
            </small>
          </div>
          <em className={person.status}>{person.status}</em>
        </div>
      ))}
    </article>
  );
}
