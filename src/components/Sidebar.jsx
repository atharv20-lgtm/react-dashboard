import React from "react";
import {
  Activity,
  BriefcaseBusiness,
  HardDrive,
  Layers,
  LayoutDashboard,
  ListChecks,
  Settings,
  Users,
  X
} from "lucide-react";

const pages = [
  { name: "Dashboard", icon: <LayoutDashboard /> },
  { name: "Users", icon: <Users /> },
  { name: "Projects", icon: <BriefcaseBusiness /> },
  { name: "Tasks", icon: <ListChecks /> },
  { name: "Activity", icon: <Activity /> }
];

export default function Sidebar({ page, openCount, isOpen, close, goTo }) {
  return (
    <aside className={isOpen ? "on" : ""}>
      <div className="brand">
        <Layers size={32} strokeWidth={2.6} /> Nexus<span>.</span>
        <button className="mobile" aria-label="Close menu" onClick={close}>
          <X />
        </button>
      </div>

      <h4>Workspace</h4>
      {pages.map((item) => (
        <button
          key={item.name}
          className={page === item.name ? "active" : ""}
          onClick={() => goTo(item.name)}
        >
          {item.icon} {item.name}
          {item.name === "Tasks" && <small>{openCount}</small>}
        </button>
      ))}

      <hr />

      <h4>System</h4>
      <button
        className={page === "Settings" ? "active" : ""}
        onClick={() => goTo("Settings")}
      >
        <Settings /> Settings
      </button>

      <section className="storage">
        <img src="./waves.svg" alt="" />
        <div className="row">
          <HardDrive /> Available storage
        </div>
        <strong>75.2 GB</strong> of 100 GB
        <div className="track">
          <div />
        </div>
      </section>
    </aside>
  );
}
