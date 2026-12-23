import React, { useState } from "react";
import {
  ArrowRight,
  Bell,
  ChevronDown,
  Menu,
  Moon,
  Search,
  Settings,
  Sun
} from "lucide-react";

import Sidebar from "./Sidebar";
import { load, save } from "../storage";

export default function Navigation({
  page,
  navigate,
  openCount,
  search,
  onSearch,
  dark,
  changeTheme
}) {
  const [menu, setMenu] = useState("");
  const [read, setRead] = useState(() => load("nexus.read", false));

  function closeMenu() {
    setMenu("");
  }

  function toggleMenu(name) {
    if (menu === name) {
      closeMenu();
    } else {
      setMenu(name);
    }
  }

  function showNotifications() {
    toggleMenu("Notifications");
    setRead(true);
    save("nexus.read", true);
  }

  function goTo(destination) {
    closeMenu();
    navigate(destination);
  }

  function handleKey(event) {
    if (event.key === "Escape") {
      closeMenu();
    }
  }

  return (
    <nav onKeyDown={handleKey}>
      {menu && (
        <button
          aria-label="Dismiss menu"
          className={menu === "Sidebar" ? "shade" : "dismiss"}
          onClick={closeMenu}
        />
      )}

      <Sidebar
        page={page}
        openCount={openCount}
        isOpen={menu === "Sidebar"}
        close={closeMenu}
        goTo={goTo}
      />

      <header>
        <button
          className="mobile"
          aria-label="Open menu"
          onClick={() => setMenu("Sidebar")}
        >
          <Menu />
        </button>

        <div className="search row">
          <Search />
          <input
            id="search"
            type="search"
            aria-label="Search workspace"
            placeholder="Search workspace..."
            value={search}
            onFocus={closeMenu}
            onChange={(event) => onSearch(event.target.value)}
          />
          {!search && <kbd>Ctrl K</kbd>}
        </div>

        <button
          className="theme-switch"
          role="switch"
          aria-label="Dark mode"
          aria-checked={dark}
          onClick={changeTheme}
          title={dark ? "Switch to light mode" : "Switch to dark mode"}
        >
          <Sun size={17} />
          <Moon size={17} />
        </button>

        <button className="bell" aria-label="Notifications" onClick={showNotifications}>
          <Bell />
          {!read && <i />}
        </button>

        <button
          className="profile"
          aria-label="Profile"
          onClick={() => toggleMenu("Profile")}
        >
          <span className="avatar">AJ</span>
          <strong>Alex Johnson</strong>
          <ChevronDown size={16} />
        </button>

        {menu === "Profile" && (
          <article className="popup">
            <h2>Profile</h2>
            <p>Alex Johnson</p>
            <button onClick={() => goTo("Settings")}>
              <Settings /> Settings
            </button>
          </article>
        )}

        {menu === "Notifications" && (
          <article className="popup">
            <h2>Notifications</h2>
            <p>Marc Evans · Deployment scripts pending</p>
            <button onClick={() => goTo("Activity")}>
              View activity <ArrowRight />
            </button>
          </article>
        )}
      </header>
    </nav>
  );
}
