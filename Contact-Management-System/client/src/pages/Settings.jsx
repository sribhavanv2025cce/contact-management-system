import { Link } from "react-router-dom";

function Settings({ darkMode, setDarkMode }) {
  return (
    <div className="settings-page">
      <div className="settings-hero">
        <div>
          <h1>Settings & Preferences</h1>
          <p>Customize your Contact Manager experience.</p>
        </div>
        <span className="settings-hero-icon">⚙️</span>
      </div>

      <section className="settings-section">
        <h2>Appearance</h2>

        <div className="settings-theme-card">
          <div>
            <h3>🌙 Dark Mode</h3>
            <p>Change the appearance of your application.</p>
          </div>

          <button
            className={`theme-toggle ${darkMode ? "enabled" : ""}`}
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "ON" : "OFF"}
          </button>
        </div>
      </section>

      <section className="settings-section">
        <h2>Quick Access</h2>
        <p className="settings-description">
          Navigate to your favourite features.
        </p>

        <div className="settings-quick-grid">
          <Link to="/contacts" className="settings-quick-card contacts-card">
            <span className="settings-card-icon">👥</span>
            <h3>Manage Contacts</h3>
            <p>View and organize your contacts.</p>
            <span className="settings-card-link">Open page →</span>
          </Link>

          <Link to="/favourites" className="settings-quick-card favourites-card">
            <span className="settings-card-icon">⭐</span>
            <h3>Favourites</h3>
            <p>Access your important contacts.</p>
            <span className="settings-card-link">Open page →</span>
          </Link>

          <Link to="/birthdays" className="settings-quick-card birthdays-card">
            <span className="settings-card-icon">🎂</span>
            <h3>Birthdays</h3>
            <p>Check upcoming birthdays.</p>
            <span className="settings-card-link">Open page →</span>
          </Link>

          <Link to="/categories" className="settings-quick-card categories-card">
            <span className="settings-card-icon">📁</span>
            <h3>Categories</h3>
            <p>Organize contacts by category.</p>
            <span className="settings-card-link">Open page →</span>
          </Link>
        </div>
      </section>

      <section className="settings-about-card">
        <div className="settings-about-icon">📇</div>
        <h2>Contact Management System</h2>
        <p>
          A simple and smart way to manage, organize, and access all your
          contacts in one place.
        </p>
        <span className="settings-version">Version 1.0.0</span>
      </section>

      <section className="settings-help">
        <h2>Need help?</h2>
        <p>Go back to your dashboard to explore your contacts.</p>
        <Link to="/" className="settings-dashboard-btn">
          Go to Dashboard →
        </Link>
      </section>
    </div>
  );
}

export default Settings;