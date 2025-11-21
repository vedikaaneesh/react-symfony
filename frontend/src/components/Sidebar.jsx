import { NavLink } from "react-router-dom";
import "./Sidebar.css";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <NavLink to="/welcome/profile" className="sidebar-btn">
        Profile
      </NavLink>

      <NavLink to="/welcome/privacy" className="sidebar-btn">
        Privacy
      </NavLink>

      <NavLink to="/welcome/messages" className="sidebar-btn">
        Messages
      </NavLink>

      <NavLink to="/welcome/connections" className="sidebar-btn">
        Connections
      </NavLink>

      <NavLink to="/welcome/settings" className="sidebar-btn">
        Settings
      </NavLink>
    </div>
  );
}
