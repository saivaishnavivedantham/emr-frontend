import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/clients", label: "Clients" },
  { to: "/appointments", label: "Appointments" },
  { to: "/inventory", label: "Inventory" },
  { to: "/billing", label: "Billing" },
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">EMR App</div>
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;

