import { Building2, LayoutDashboard, LogOut, Menu, Settings, Star, Store, Users, X } from "lucide-react";
import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
const navForRole = { USER: [["/dashboard", "Dashboard", LayoutDashboard], ["/stores", "Stores", Store], ["/my-ratings", "My ratings", Star]], OWNER: [["/owner", "Dashboard", LayoutDashboard], ["/owner/stores", "My stores", Building2]], ADMIN: [["/admin", "Dashboard", LayoutDashboard], ["/admin/stores", "Stores", Store], ["/admin/users", "Users", Users], ["/admin/ratings", "Ratings", Star]] } as const;
export default function AppShell() {
  const { user, logout } = useAuth(); const navigate = useNavigate(); const [open, setOpen] = useState(false);
  if (!user) return null;
  const links = navForRole[user.role];
  function signOut() { logout(); navigate("/login", { replace: true }); }
  return <div className="app-shell"><header className="topbar"><NavLink className="brand" to={user.role === "USER" ? "/dashboard" : user.role === "OWNER" ? "/owner" : "/admin"}><Store aria-hidden="true" /> StoreRate</NavLink><button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button><div className="user-menu"><span>{user.name}</span><button className="icon-button" onClick={signOut} aria-label="Log out"><LogOut /></button></div></header><aside className={`sidebar ${open ? "sidebar--open" : ""}`}><nav>{links.map(([to, text, Icon]) => <NavLink key={to} to={to} onClick={() => setOpen(false)}><Icon aria-hidden="true" />{text}</NavLink>)}<NavLink to="/profile" onClick={() => setOpen(false)}><Settings aria-hidden="true" />Profile</NavLink></nav><button className="sidebar-logout" onClick={signOut}><LogOut aria-hidden="true" />Log out</button></aside><main className="app-main"><Outlet /></main></div>;
}
