import { BriefcaseBusiness, DollarSign, ListChecks, Users } from "lucide-react";

export const activities = [
  {
    initials: "SM",
    name: "Sarah Miller",
    team: "Design Team",
    action: "Created project Brand Kit",
    time: "2 mins ago",
    status: "Completed"
  },
  {
    initials: "ME",
    name: "Marc Evans",
    team: "Dev Ops",
    action: "Updated deployment scripts",
    time: "45 mins ago",
    status: "Pending"
  },
  {
    initials: "OB",
    name: "Olivia Brown",
    team: "Marketing",
    action: "New user registration",
    time: "2 hours ago",
    status: "Completed"
  },
  {
    initials: "DL",
    name: "Daniel Lee",
    team: "Product Team",
    action: "Updated project roadmap",
    time: "4 hours ago",
    status: "Completed"
  }
];

export const initialTasks = [
  {
    id: 1,
    title: "Review marketing assets",
    priority: "High Priority",
    due: "Today",
    done: false
  },
  {
    id: 2,
    title: "Weekly sync with frontend",
    priority: "Normal",
    due: "Tomorrow",
    done: false
  },
  {
    id: 3,
    title: "Update documentation",
    priority: "Normal",
    due: "Friday",
    done: false
  },
  {
    id: 4,
    title: "Prepare sprint planning",
    priority: "Normal",
    due: "Monday",
    done: false
  }
];

export const stats = [
  {
    title: "Total users",
    value: "14,285",
    change: "12.5%",
    icon: Users,
    image: "users.svg",
    color: "blue"
  },
  {
    title: "Active projects",
    value: "64",
    change: "4.2%",
    icon: BriefcaseBusiness,
    image: "projects.svg",
    color: "teal"
  },
  {
    title: "Open tasks",
    value: "182",
    change: "-2.1%",
    icon: ListChecks,
    image: "tasks.svg",
    color: "orange"
  },
  {
    title: "Revenue (MTD)",
    value: "$42,850",
    change: "18.7%",
    icon: DollarSign,
    image: "revenue.svg",
    color: "purple"
  }
];

export const descriptions = {
  Dashboard: "Welcome back, Alex. Here’s what’s happening in your workspace.",
  Users: "People in recent activity",
  Projects: "Project updates from recent activity",
  Tasks: "Your personal checklist",
  Activity: "All workspace activity",
  Settings: "Workspace preferences",
  Search: "Matching activity and tasks across your workspace"
};
