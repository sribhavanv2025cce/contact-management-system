import { ContactRound, LayoutDashboard } from "lucide-react";

function Navbar() {
  return (
    <header className="topbar">
      <a className="brand" href="/">
        <span className="brand-icon"><ContactRound size={22} /></span>
        <span>contact<span className="brand-accent">ly</span></span>
      </a>
      <div className="topbar-right">
        <span className="topbar-label"><LayoutDashboard size={16} /> Contact workspace</span>
        <div className="profile-avatar">S</div>
      </div>
    </header>
  );
}

export default Navbar;
