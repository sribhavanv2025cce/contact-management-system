
import { Link } from "react-router-dom";

function Dashboard({ contacts }) {
  const totalContacts = contacts.length;

  const favouriteCount = contacts.filter(
    (contact) => contact.favourite
  ).length;

  const workCount = contacts.filter(
    (contact) => contact.category === "Work"
  ).length;

  const familyCount = contacts.filter(
    (contact) => contact.category === "Family"
  ).length;

  const recentContacts = [...contacts]
    .sort(
      (a, b) =>
        new Date(b.createdAt || 0) -
        new Date(a.createdAt || 0)
    )
    .slice(0, 4);

  const upcomingBirthdays = contacts
    .filter((contact) => contact.birthday)
    .map((contact) => {
      const today = new Date();
      const birthday = new Date(contact.birthday);

      let nextBirthday = new Date(
        today.getFullYear(),
        birthday.getMonth(),
        birthday.getDate()
      );

      today.setHours(0, 0, 0, 0);
      nextBirthday.setHours(0, 0, 0, 0);

      if (nextBirthday < today) {
        nextBirthday.setFullYear(today.getFullYear() + 1);
      }

      const daysLeft = Math.round(
        (nextBirthday - today) / (1000 * 60 * 60 * 24)
      );

      return { ...contact, daysLeft };
    })
    .filter((contact) => contact.daysLeft <= 30)
    .sort((a, b) => a.daysLeft - b.daysLeft);

  return (
    <div className="dashboard-page">

      <div className="dashboard-welcome">
        <div>
          <span>CONTACT MANAGEMENT</span>
          <h1>Welcome Back! 👋</h1>
          <p>Manage all your important contacts in one place.</p>
          <Link to="/contacts" className="dashboard-primary-btn">
            + Add or Manage Contacts
          </Link>
        </div>
        <div className="dashboard-welcome-icon">📇</div>
      </div>

      <div className="dashboard-stats">

        <div className="dashboard-stat-card blue">
          <div className="dashboard-stat-icon">👥</div>
          <p>Total Contacts</p>
          <h2>{totalContacts}</h2>
          <Link to="/contacts">View contacts →</Link>
        </div>

        <div className="dashboard-stat-card orange">
          <div className="dashboard-stat-icon">⭐</div>
          <p>Favourite Contacts</p>
          <h2>{favouriteCount}</h2>
          <Link to="/favourites">View favourites →</Link>
        </div>

        <div className="dashboard-stat-card green">
          <div className="dashboard-stat-icon">💼</div>
          <p>Work Contacts</p>
          <h2>{workCount}</h2>
          <Link to="/categories">View categories →</Link>
        </div>

        <div className="dashboard-stat-card purple">
          <div className="dashboard-stat-icon">🏠</div>
          <p>Family Contacts</p>
          <h2>{familyCount}</h2>
          <Link to="/categories">View categories →</Link>
        </div>

      </div>

      <div className="dashboard-content-grid">

        <section className="dashboard-panel">
          <div className="dashboard-panel-heading">
            <div>
              <h2>Recently Added Contacts</h2>
              <p>Your latest saved contacts</p>
            </div>
            <Link to="/contacts">View All →</Link>
          </div>

          {recentContacts.length > 0 ? (
            <div className="recent-contact-list">
              {recentContacts.map((contact) => (
                <div className="recent-contact-item" key={contact._id}>
                  <div className="contact-avatar">
                    {(contact.name || "?").charAt(0).toUpperCase()}
                  </div>

                  <div className="recent-contact-info">
                    <h3>{contact.name}</h3>
                    <p>{contact.phone}</p>
                  </div>

                  <Link
                    to={`/contacts/${contact._id}`}
                    className="dashboard-view-btn"
                  >
                    View
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <div className="dashboard-empty">
              No contacts added yet.
            </div>
          )}

        </section>

        <section className="dashboard-panel">
          <div className="dashboard-panel-heading">
            <div>
              <h2>Upcoming Birthdays 🎂</h2>
              <p>Remember your special people</p>
            </div>
            <Link to="/birthdays">View All →</Link>
          </div>

          {upcomingBirthdays.length > 0 ? (
            <div className="birthday-list">
              {upcomingBirthdays.map((contact) => (
                <div className="birthday-item" key={contact._id}>
                  <div className="birthday-icon">🎂</div>
                  <div>
                    <h3>{contact.name}</h3>
                    <p>
                      {contact.daysLeft === 0
                        ? "Birthday today!"
                        : `${contact.daysLeft} days remaining`}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="dashboard-empty">
              <span>🎈</span>
              <h3>No upcoming birthdays</h3>
              <p>No birthdays in the next 30 days.</p>
            </div>
          )}

        </section>

      </div>

    </div>
  );
}

export default Dashboard;
